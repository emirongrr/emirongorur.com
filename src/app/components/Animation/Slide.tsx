type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

// CSS only: the content is visible even before (or without) JavaScript.
export const Slide = ({ children, className = "", delay = 0 }: Props) => (
  <div
    className={`animate-slide-in ${className}`}
    style={{ animationDelay: `${delay}s` }}
  >
    {children}
  </div>
);
