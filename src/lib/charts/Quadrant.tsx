import type { CSSProperties, ReactNode } from "react";
import { color } from "../format";
import { Icon, type IconName } from "../Icon";
import type { Color } from "../types";

export type QuadrantAxis = { label: string; low: string; high: string };
export type QuadrantCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";
export type QuadrantProps = { title: string; x: QuadrantAxis; y: QuadrantAxis; children: ReactNode };
export type QuadrantAreaProps = { corner: QuadrantCorner; label: string; caption?: string; color?: Color };
export type QuadrantPointProps = { x: number; y: number; label: string; caption?: string; color?: Color; icon?: IconName };

const share = (value: number) => `${Math.max(0, Math.min(1, value)) * 100}%`;
const tone = (slot: Color | undefined) => (slot === undefined ? {} : { "--quadrant-tone": color(slot) });

function QuadrantRoot({ title, x, y, children }: QuadrantProps) {
  return (
    <figure className="quadrant" role="group" aria-label={title}>
      <div className="quadrant-axis is-y">
        <span>{y.low}</span>
        <strong>{y.label}</strong>
        <span>{y.high}</span>
      </div>
      <div className="quadrant-plot">{children}</div>
      <div className="quadrant-axis is-x">
        <span>{x.low}</span>
        <strong>{x.label}</strong>
        <span>{x.high}</span>
      </div>
    </figure>
  );
}

function QuadrantArea({ corner, label, caption, color: slot }: QuadrantAreaProps) {
  return (
    <div className={`quadrant-area is-${corner}`} style={tone(slot) as CSSProperties}>
      <strong className="quadrant-area-label">{label}</strong>
      {caption && <span className="quadrant-area-caption">{caption}</span>}
    </div>
  );
}

function QuadrantPoint({ x, y, label, caption, color: slot, icon }: QuadrantPointProps) {
  const spot = { left: share(x), bottom: share(y), ...tone(slot) } as CSSProperties;
  return (
    <div className={x > 0.6 ? "quadrant-point is-before" : "quadrant-point"} style={spot}>
      <span className="quadrant-dot" aria-hidden="true">
        {icon && <Icon name={icon} size="sm" />}
      </span>
      <span className="quadrant-tag">
        <strong>{label}</strong>
        {caption && <span>{caption}</span>}
      </span>
    </div>
  );
}

export const Quadrant = Object.assign(QuadrantRoot, { Area: QuadrantArea, Point: QuadrantPoint });
