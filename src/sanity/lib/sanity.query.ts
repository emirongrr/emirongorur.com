import { groq } from "next-sanity";

export const jobQuery = groq`*[_type == "job"] | order(_createdAt desc){
    _id,
    name,
    jobTitle,
    "logo": logo.asset->url,
    url,
    description,
    startDate,
    endDate,
  }`;

export const projectsQuery = groq`*[_type == "project"] | order(_createdAt desc){
    _id, 
    name,
    "slug": slug.current,
    tagline,
    "logo": logo.asset->url,
  }`;

// "languange" is spelled this way in the schema and in the stored documents.
const publishedPost = groq`_type == "Post" && isPublished == true && defined(slug.current)`;

const postFields = groq`
  "slug": slug.current,
  title,
  description,
  "published": coalesce(date, _createdAt),
  "updated": _updatedAt,
  "tags": coalesce(tags, []),
  "words": length(string::split(pt::text(body), " ")),
  "languages": *[${publishedPost} && slug.current == ^.slug.current].languange`;

export const postsQuery = groq`*[${publishedPost} && languange == $lang] | order(coalesce(date, _createdAt) desc){${postFields}
}`;

export const postSlugsQuery = groq`array::unique(*[${publishedPost}].slug.current)`;

export const singlePostQuery = groq`*[${publishedPost} && languange == $lang && slug.current == $slug][0]{${postFields},
  canonicalLink,
  "cover": coverImage{"url": asset->url, alt},
  body[]{
    ...,
    _type == "image" => {"url": asset->url}
  }
}`;
