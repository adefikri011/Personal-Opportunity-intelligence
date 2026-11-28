import "server-only";

import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";

import { db } from "@/lib/db";
import * as schema from "@/lib/db/schema";

function getAuthConfig() {
  const secret = process.env.BETTER_AUTH_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error(
      "BETTER_AUTH_SECRET must be set to a random value of at least 32 characters.",
    );
  }

  const baseURL = process.env.BETTER_AUTH_URL;

  if (!baseURL) {
    throw new Error("BETTER_AUTH_URL must be set to the canonical app URL.");
  }

  return { secret, baseURL };
}

function createAuth(
  secret: string,
  baseURL: string,
  options: { disableSignUp: boolean; autoSignIn: boolean },
) {
  return betterAuth({
    appName: "ORVANTA",
    baseURL,
    secret,
    trustedOrigins: [baseURL],
    rateLimit: {
      enabled: true,
      storage: "database",
      window: 60,
      max: 100,
      customRules: {
        "/sign-in/email": { window: 60, max: 5 },
      },
    },
    database: drizzleAdapter(db, {
      provider: "pg",
      schema,
      transaction: false,
    }),
    emailAndPassword: {
      enabled: true,
      disableSignUp: options.disableSignUp,
      autoSignIn: options.autoSignIn,
      minPasswordLength: 12,
      maxPasswordLength: 128,
    },
  });
}

let authInstance: ReturnType<typeof createAuth> | undefined;
let bootstrapAuthInstance: ReturnType<typeof createAuth> | undefined;

export function getAuth() {
  if (authInstance) return authInstance;

  const { secret, baseURL } = getAuthConfig();
  authInstance = createAuth(secret, baseURL, {
    disableSignUp: true,
    autoSignIn: true,
  });

  return authInstance;
}

export function getBootstrapAuth() {
  if (bootstrapAuthInstance) return bootstrapAuthInstance;

  const { secret, baseURL } = getAuthConfig();
  bootstrapAuthInstance = createAuth(secret, baseURL, {
    disableSignUp: false,
    autoSignIn: false,
  });

  return bootstrapAuthInstance;
}
