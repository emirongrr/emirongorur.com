import { memo, ReactNode } from "react";
import InfiniteLoopSlider from "./InfiniteLoopSlider";
import { STACKS } from "./stacks";

const Tag = memo(({ icon, title }: { icon: ReactNode; title: string }) => (
  <div className="mr-3  flex w-max items-center gap-2 rounded-full border border-neutral-300 bg-neutral-50 px-5 py-2 text-[15px] shadow-sm dark:border-neutral-700 dark:bg-[#080808] dark:text-neutral-50">
    {icon}
    <span>{title}</span>
  </div>
));

Tag.displayName = "Tag";

const skills = Object.entries(STACKS);

// Every skill appears in one row. The order is fixed so that the list is part
// of the server-rendered HTML, where search engines can read it.
// Dealing them out one by one keeps the rows about equally long.
const rows = [0, 1, 2].map((row) =>
  skills.filter((_, index) => index % 3 === row),
);

const Skills = () => (
  // The mask fades the edges in both themes, without a layer on top of the rows.
  <div className="flex w-full flex-col gap-y-4 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
    {rows.map((row, index) => (
      <InfiniteLoopSlider key={index} isReverse={index === 1}>
        {/* The loop moves by half the track, which is two of the four copies. */}
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} className="flex shrink-0" aria-hidden={copy > 0}>
            {row.map(([title, icon]) => (
              <Tag key={title} icon={icon} title={title} />
            ))}
          </div>
        ))}
      </InfiniteLoopSlider>
    ))}
  </div>
);

export default Skills;
