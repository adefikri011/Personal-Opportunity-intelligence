export type AuthEnvironment = {
  secret: string;
  baseURL: string;
};

export type AuthBehavior = {
  disableSignUp: boolean;
  autoSignIn: boolean;
};

export function getAuthEnvironment(): AuthEnvironment {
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

export function getAuthOptions(
  environment: AuthEnvironment,
  behavior: AuthBehavior,
) {
  return {
    appName: "ORVANTA",
    baseURL: environment.baseURL,
    secret: environment.secret,
    trustedOrigins: [environment.baseURL],
    rateLimit: {
      enabled: true,
      storage: "database" as const,
      window: 60,
      max: 100,
      customRules: {
        "/sign-in/email": { window: 60, max: 5 },
      },
    },
    emailAndPassword: {
      enabled: true,
      disableSignUp: behavior.disableSignUp,
      autoSignIn: behavior.autoSignIn,
      minPasswordLength: 12,
      maxPasswordLength: 128,
    },
  };
}
