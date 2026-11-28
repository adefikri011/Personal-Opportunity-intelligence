import "server-only";

import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";

import { getAuthEnvironment, getAuthOptions } from "@/lib/auth/config";
import { db } from "@/lib/db";
import * as schema from "@/lib/db/schema";

function createAuth(
  environment: ReturnType<typeof getAuthEnvironment>,
  options: { disableSignUp: boolean; autoSignIn: boolean },
) {
  return betterAuth({
    ...getAuthOptions(environment, options),
    database: drizzleAdapter(db, {
      provider: "pg",
      schema,
      transaction: false,
    }),
  });
}

let authInstance: ReturnType<typeof createAuth> | undefined;
let bootstrapAuthInstance: ReturnType<typeof createAuth> | undefined;

export function getAuth() {
  if (authInstance) return authInstance;

  authInstance = createAuth(getAuthEnvironment(), {
    disableSignUp: true,
    autoSignIn: true,
  });

  return authInstance;
}

export function getBootstrapAuth() {
  if (bootstrapAuthInstance) return bootstrapAuthInstance;

  bootstrapAuthInstance = createAuth(getAuthEnvironment(), {
    disableSignUp: false,
    autoSignIn: false,
  });

  return bootstrapAuthInstance;
}
