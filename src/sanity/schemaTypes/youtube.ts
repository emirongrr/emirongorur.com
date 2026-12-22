import { defineField, defineType } from "sanity";
import { FiYoutube } from "react-icons/fi";

export const youtube = defineType({
  name: "youtube",
  title: "Youtube",
  type: "object",
  icon: FiYoutube,
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      initialValue: "Youtube Video",
    }),
    defineField({ name: "url", title: "URL", type: "url" }),
  ],
  preview: { select: { title: "title", subtitle: "url" } },
});
