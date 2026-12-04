type BarProps = {
  className?: string;
};

/** Twelve flat squares: one bar, scored for the hand. */
export function Bar({ className }: BarProps) {
  return (
    <span className={["bar", className].filter(Boolean).join(" ")} aria-hidden="true">
      {Array.from({ length: 12 }, (_, index) => (
        <span className="bar__piece" key={index} />
      ))}
    </span>
  );
}
