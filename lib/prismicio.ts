import * as prismic from "@prismicio/client";
import { enableAutoPreviews } from "@prismicio/next";

// If you prefer a hardcoded repo name, replace the env var usage.
export const repositoryName = process.env.NEXT_PUBLIC_PRISMIC_REPOSITORY_NAME;

if (!repositoryName) {
  // This throws during dev/build if env var isn't set — clearer than silent failing.
  // You can comment this out if you prefer.
  // eslint-disable-next-line no-console
  console.warn(
    "Missing NEXT_PUBLIC_PRISMIC_REPOSITORY_NAME. Add it to .env.local (see .env.example)."
  );
}

export function createClient(config: prismic.ClientConfig = {}) {
  const client = prismic.createClient(repositoryName ?? "", {
    accessToken: process.env.PRISMIC_ACCESS_TOKEN,
    ...config,
  });

  enableAutoPreviews({ client });

  return client;
}

export { prismic };
