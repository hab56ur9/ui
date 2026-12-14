import type { CSSProperties, ReactNode } from "react";
import { color } from "./format";
import type { Color } from "./types";

export type LevelProps = { value: number; max?: number; label?: ReactNode; color?: Color };

export function Level({ value, max = 3, label, color: slot }: LevelProps) {
  const tone = slot === undefined ? undefined : ({ "--level-tone": color(slot) } as CSSProperties);
  return (
    <span className="level" role="meter" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={typeof label === "string" ? label : undefined} style={tone}>
      <span className="level-bars" aria-hidden="true">
        {Array.from({ length: max }, (_, i) => (
          <span key={i} className={i < value ? "level-bar is-on" : "level-bar"} style={{ "--level-step": (i + 1) / max } as CSSProperties} />
        ))}
      </span>
      {label && <span className="level-label">{label}</span>}
    </span>
  );
}
