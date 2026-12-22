import { sanityFetch } from "../../sanity/lib/client";
import { projectsQuery } from "../../sanity/lib/sanity.query";
import { siteConfig } from "../config/site";
import type { ProjectType } from "../types";

const ethrexUrl =
  "https://github.com/lambdaclass/ethrex/commits/main/?author=emirongrr";

export type FeaturedProject = ProjectType & { href: string };

export async function getFeaturedProjects(descriptions: {
  portfolio: string;
  ethrex: string;
}): Promise<FeaturedProject[]> {
  const projects = await sanityFetch<ProjectType[]>({
    query: projectsQuery,
    tags: ["project"],
  });

  return projects.flatMap((project) => {
    const name = project.name.toLowerCase();

    if (name.includes("portfolio")) {
      return [
        { ...project, href: siteConfig.url, tagline: descriptions.portfolio },
      ];
    }
    if (name.includes("ethereum rust execution client")) {
      return [{ ...project, href: ethrexUrl, tagline: descriptions.ethrex }];
    }
    return [];
  });
}
