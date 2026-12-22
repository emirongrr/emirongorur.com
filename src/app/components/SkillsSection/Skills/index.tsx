import styled from "@emotion/styled";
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

// Each row starts at a different skill. The order is fixed so that the list is
// part of the server-rendered HTML, where search engines can read it.
const rows = [0, 1, 2].map((row) => {
  const offset = Math.floor((skills.length / 3) * row);
  return [...skills.slice(offset), ...skills.slice(0, offset)];
});

const Skills = () => {
  const sliders = rows.map((row, index) => (
    <InfiniteLoopSlider key={index} isReverse={index === 1}>
      {/* Rendered twice: the loop moves by exactly half the track. */}
      {[0, 1].map((copy) => (
        <div key={copy} className="flex" aria-hidden={index > 0 || copy > 0}>
          {row.map(([title, icon]) => (
            <Tag key={title} icon={icon} title={title} />
          ))}
        </div>
      ))}
    </InfiniteLoopSlider>
  ));

  return (
    <div className="space-y-8">
      <div className="flex w-full">
        <div className="relative flex w-full flex-col justify-start gap-y-4 overflow-hidden py-2">
          {sliders}
          <StyledFade className="fade hidden dark:flex" />
        </div>
      </div>
    </div>
  );
};

export default Skills;

const StyledFade = styled.div`
  pointer-events: none;
  background: linear-gradient(
    90deg,
    #000,
    transparent 10%,
    transparent 90%,
    #000
  );
  position: absolute;
  inset: 0;
`;
