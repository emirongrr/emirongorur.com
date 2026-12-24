import type { ReactNode } from "react";

type Props = { children: ReactNode; isReverse?: boolean };

const InfiniteLoopSlider = ({ children, isReverse = false }: Props) => (
  <div
    className={`flex w-fit animate-looping-tag ${
      isReverse ? "[animation-direction:reverse]" : ""
    }`}
  >
    {children}
  </div>
);

export default InfiniteLoopSlider;
