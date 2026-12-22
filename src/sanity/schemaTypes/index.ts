import { type SchemaTypeDefinition } from "sanity";

import authorType from "./authorType";
import blockContent from "./blockContent";
import job from "./job";
import postType from "./postType";
import project from "./projects";
import quiz from "./quiz";
import { table } from "./table";
import { youtube } from "./youtube";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    postType,
    authorType,
    project,
    job,
    blockContent,
    quiz,
    table,
    youtube,
  ],
};
