const requiredEnvVars = ["NEXT_PUBLIC_API_URL"] as const;

type EnvVars = Record<(typeof requiredEnvVars)[number], string>;

function validateEnv(): EnvVars {
  const missing: string[] = [];
  const env: Record<string, string> = {};

  for (const key of requiredEnvVars) {
    const value = process.env[key];
    if (!value) {
      missing.push(key);
    } else {
      env[key] = value;
    }
  }

  if (missing.length > 0 && process.env.NODE_ENV === "production") {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }

  return {
    NEXT_PUBLIC_API_URL: env.NEXT_PUBLIC_API_URL || "http://localhost:8080",
  };
}

export const env = validateEnv();
