import { createClient } from "@sanity/client";

function required(name: string, value: string | undefined): string {
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

export const projectId = required(
  "NEXT_PUBLIC_SANITY_PROJECT_ID",
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
);
export const dataset = required(
  "NEXT_PUBLIC_SANITY_DATASET",
  process.env.NEXT_PUBLIC_SANITY_DATASET,
);

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-12-25",
  useCdn: true,
});

export const sanityFetch = <Result>(
  query: string,
  params: Record<string, string> = {},
) =>
  client.fetch<Result>(query, params, {
    next: { revalidate: 300, tags: ["Post"] },
  });
