import type { CSSProperties } from "react";

type Kind = "citrus" | "ginger" | "green";

type ProduceProps = {
  kind: Kind;
  className?: string;
  style?: CSSProperties;
};

/** Flat produce drawings made only from solid shapes and hard borders. */
export function Produce({ kind, className, style }: ProduceProps) {
  return (
    <div
      className={["produce", `produce--${kind}`, className].filter(Boolean).join(" ")}
      style={style}
      aria-hidden="true"
    >
      {kind === "citrus" && (
        <>
          <span className="produce__rind" />
          {Array.from({ length: 8 }, (_, index) => (
            <span
              className="citrus__segment"
              key={index}
              style={{ "--a": `${index * 45}deg` } as CSSProperties}
            />
          ))}
          <span className="citrus__pit" />
        </>
      )}
      {kind === "ginger" && (
        <>
          <span className="ginger__root" />
          <span className="ginger__knob ginger__knob--a" />
          <span className="ginger__knob ginger__knob--b" />
          <span className="ginger__knob ginger__knob--c" />
        </>
      )}
      {kind === "green" && (
        <>
          <span className="green__stalk" />
          <span className="green__leaf green__leaf--a" />
          <span className="green__leaf green__leaf--b" />
          <span className="green__leaf green__leaf--c" />
        </>
      )}
    </div>
  );
}
