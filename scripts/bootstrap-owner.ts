import { config } from "dotenv";
import { Pool } from "@neondatabase/serverless";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";
import { drizzle } from "drizzle-orm/neon-serverless";
import { emitKeypressEvents } from "node:readline";
import { createInterface } from "node:readline/promises";
import { z } from "zod";

import { getAuthEnvironment, getAuthOptions } from "@/lib/auth/config";
import * as schema from "@/lib/db/schema";
import { user } from "@/lib/db/schema/auth";

const advisoryLockNamespace = 0x4f525641;
const advisoryLockId = 1;

config({ path: ".env.local" });

function promptSecret(label: string) {
  const input = process.stdin;

  if (!input.isTTY || typeof input.setRawMode !== "function") {
    throw new Error("Run this command in an interactive terminal.");
  }

  emitKeypressEvents(input);
  input.setRawMode(true);
  input.resume();
  process.stdout.write(label);

  return new Promise<string>((resolve, reject) => {
    const characters: string[] = [];

    function cleanup() {
      input.off("keypress", onKeypress);
      input.setRawMode(false);
      input.pause();
    }

    function onKeypress(
      character: string,
      key: { ctrl?: boolean; name?: string },
    ) {
      if (key.ctrl && key.name === "c") {
        cleanup();
        process.stdout.write("\n");
        reject(new Error("Bootstrap cancelled."));
        return;
      }

      if (key.name === "return") {
        cleanup();
        process.stdout.write("\n");
        resolve(characters.join(""));
        return;
      }

      if (key.name === "backspace") {
        if (characters.pop()) process.stdout.write("\b \b");
        return;
      }

      if (!key.ctrl && character) {
        const enteredCharacters = [...character];
        characters.push(...enteredCharacters);
        process.stdout.write("*".repeat(enteredCharacters.length));
      }
    }

    input.on("keypress", onKeypress);
  });
}

async function main() {
  if (!process.stdin.isTTY) {
    throw new Error("Run this command in an interactive terminal.");
  }

  const connectionString = process.env.DATABASE_URL_UNPOOLED;

  if (!connectionString) {
    throw new Error("DATABASE_URL_UNPOOLED is required for owner bootstrap.");
  }

  const prompt = createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const name = (await prompt.question("Nama owner: ")).trim();
  const email = (await prompt.question("Email owner: ")).trim();
  prompt.close();

  if (!name || name.length > 80) {
    throw new Error("Name must contain between 1 and 80 characters.");
  }

  if (!z.string().email().safeParse(email).success) {
    throw new Error("Enter a valid email address.");
  }

  const password = await promptSecret("Kata sandi (12-128 karakter): ");
  const passwordConfirmation = await promptSecret("Ulangi kata sandi: ");

  if (password.length < 12 || password.length > 128) {
    throw new Error("Password must contain between 12 and 128 characters.");
  }

  if (password !== passwordConfirmation) {
    throw new Error("Passwords do not match.");
  }

  const pool = new Pool({ connectionString });

  try {
    const lockClient = await pool.connect();
    let lockAcquired = false;

    try {
      const lockResult = await lockClient.query<{ acquired: boolean }>(
        "SELECT pg_try_advisory_lock($1, $2) AS acquired",
        [advisoryLockNamespace, advisoryLockId],
      );
      lockAcquired = lockResult.rows[0]?.acquired === true;

      if (!lockAcquired) {
        throw new Error("Another owner bootstrap is already in progress.");
      }

      const database = drizzle(pool, { schema });
      const [existingUser] = await database
        .select({ id: user.id })
        .from(user)
        .limit(1);

      if (existingUser) {
        throw new Error(
          "An account already exists; owner bootstrap is one-time.",
        );
      }

      const bootstrapAuth = betterAuth({
        ...getAuthOptions(getAuthEnvironment(), {
          disableSignUp: false,
          autoSignIn: false,
        }),
        database: drizzleAdapter(database, {
          provider: "pg",
          schema,
          transaction: false,
        }),
      });

      await bootstrapAuth.api.signUpEmail({
        body: { name, email, password },
      });

      process.stdout.write("Owner account created. Sign in at /login.\n");
    } finally {
      try {
        if (lockAcquired) {
          await lockClient.query("SELECT pg_advisory_unlock($1, $2)", [
            advisoryLockNamespace,
            advisoryLockId,
          ]);
        }
      } finally {
        lockClient.release();
      }
    }
  } finally {
    await pool.end();
  }
}

main().catch((error: unknown) => {
  const message =
    error instanceof Error ? error.message : "An unexpected error occurred.";
  process.stderr.write(`Owner bootstrap failed: ${message}\n`);
  process.exitCode = 1;
});
