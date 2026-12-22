import { createClient, type QueryParams } from "next-sanity";

import { apiVersion, dataset, projectId } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
});

export const sanityFetch = async <QueryResponse>({
  query,
  qParams = {},
  tags,
}: {
  query: string;
  qParams?: QueryParams;
  tags: string[];
}): Promise<QueryResponse> => {
  try {
    const data = await client.fetch<QueryResponse>(query, qParams, {
      // Studio changes reach the static pages within five minutes.
      next: { tags, revalidate: 300 },
    });
    return data;
  } catch (error) {
    console.error("Sanity fetch error:", error);
    throw error;
  }
};
