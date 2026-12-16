import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode, type WheelEvent } from "react";
import { Badge } from "./Badge";
import { scrollBehavior } from "./hooks";
import { Icon, type IconName } from "./Icon";
import { reach } from "./reach";

export type TabItem = { id: string; label: string; icon?: IconName; badge?: string | number; disabled?: boolean; content?: ReactNode };
export type TabsProps = { items: TabItem[]; value?: string; defaultValue?: string; onChange?: (id: string) => void; variant?: "line" | "pill" | "dots"; fill?: boolean; orientation?: "horizontal" | "vertical"; label?: string; dots?: boolean };

const SWIPE = 48;

const scrollsSideways = (from: EventTarget | null, until: HTMLElement, dx: number) => {
  for (let node = from instanceof HTMLElement ? from : null; node && node !== until; node = node.parentElement) {
    const room = node.scrollWidth - node.clientWidth;
    if (room > 1 && /auto|scroll/.test(getComputedStyle(node).overflowX) && (dx > 0 ? node.scrollLeft < room - 1 : node.scrollLeft > 1)) return true;
  }
  return false;
};

const STEP: Record<string, (index: number, count: number) => number> = {
  ArrowRight: (index, count) => (index + 1) % count,
  ArrowLeft: (index, count) => (index - 1 + count) % count,
  ArrowDown: (index, count) => (index + 1) % count,
  ArrowUp: (index, count) => (index - 1 + count) % count,
  Home: () => 0,
  End: (_, count) => count - 1,
};

export function Tabs({ items, value, defaultValue, onChange, variant = "line", fill = false, orientation = "horizontal", label, dots = false }: TabsProps) {
  const base = useId();
  const list = useRef<HTMLDivElement>(null);
  const [own, setOwn] = useState(defaultValue ?? items.find((item) => !item.disabled)?.id);
  const selected = value ?? own;
  const current = items.find((item) => item.id === selected);
  const panels = items.some((item) => item.content !== undefined);
  const tabId = (id: string) => `${base}-tab-${id}`;
  const sliding = variant === "line" && orientation === "horizontal";
  const [mark, setMark] = useState<{ left: number; width: number }>();
  const [clip, setClip] = useState({ start: false, end: false });

  useLayoutEffect(() => {
    const node = list.current;
    if (!node || !sliding) return;
    const tabs = node.querySelectorAll<HTMLElement>('[role="tab"]');
    const place = () => {
      const tab = node.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
      setMark(tab ? { left: tab.offsetLeft, width: tab.offsetWidth } : undefined);
    };
    place();
    const observer = new ResizeObserver(place);
    tabs.forEach((tab) => observer.observe(tab));
    return () => observer.disconnect();
  }, [selected, sliding, items]);

  useLayoutEffect(() => {
    const node = list.current;
    if (!node || orientation === "vertical") return;
    const measure = () => {
      const scrolled = Math.abs(node.scrollLeft);
      const start = scrolled > 1;
      const end = scrolled + node.clientWidth < node.scrollWidth - 1;
      setClip((was) => (was.start === start && was.end === end ? was : { start, end }));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    node.querySelectorAll<HTMLElement>('[role="tab"]').forEach((tab) => observer.observe(tab));
    node.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      node.removeEventListener("scroll", measure);
    };
  }, [orientation, items]);

  useLayoutEffect(() => {
    const node = list.current;
    const tab = node?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
    if (!node || !tab || orientation === "vertical") return;
    const pad = parseFloat(getComputedStyle(node).scrollPaddingInlineStart) || 0;
    const left = reach({ start: node.scrollLeft, size: node.clientWidth }, { start: tab.offsetLeft, size: tab.offsetWidth }, pad);
    if (left !== undefined) node.scrollTo({ left, behavior: scrollBehavior() });
  }, [selected, orientation]);

  const [entered, setEntered] = useState<"next" | "previous">();
  const swipe = useRef({ x: 0, y: 0, wheel: 0, lock: 0, active: false });

  const select = (id: string) => {
    const order = (key?: string) => items.findIndex((item) => item.id === key);
    if (id !== selected) setEntered(order(id) > order(selected) ? "next" : "previous");
    setOwn(id);
    if (id !== selected) onChange?.(id);
  };

  const step = (direction: 1 | -1) => {
    const enabled = items.filter((item) => !item.disabled);
    const next = enabled[enabled.findIndex((item) => item.id === selected) + direction];
    if (next) select(next.id);
  };

  const onWheel = (e: WheelEvent<HTMLDivElement>) => {
    const state = swipe.current;
    if (orientation === "vertical" || Math.abs(e.deltaX) <= Math.abs(e.deltaY) || scrollsSideways(e.target, e.currentTarget, e.deltaX)) return;
    window.clearTimeout(state.lock);
    state.lock = window.setTimeout(() => {
      state.wheel = 0;
      state.active = false;
    }, 200);
    if (state.active) return;
    state.wheel += e.deltaX;
    if (Math.abs(state.wheel) < SWIPE) return;
    state.active = true;
    step(state.wheel > 0 ? 1 : -1);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") return;
    swipe.current.x = e.clientX;
    swipe.current.y = e.clientY;
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" || orientation === "vertical") return;
    const dx = e.clientX - swipe.current.x;
    const dy = e.clientY - swipe.current.y;
    if (Math.abs(dx) >= SWIPE && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const step = STEP[e.key];
    const vertical = e.key === "ArrowUp" || e.key === "ArrowDown";
    if (!step || vertical !== (orientation === "vertical")) return;
    e.preventDefault();
    const enabled = items.filter((item) => !item.disabled);
    const next =
      enabled[
        step(
          Math.max(
            0,
            enabled.findIndex((item) => item.id === selected),
          ),
          enabled.length,
        )
      ];
    if (!next) return;
    select(next.id);
    document.getElementById(tabId(next.id))?.focus();
  };

  return (
    <div className={`tabs is-${variant} is-${orientation}${fill ? " is-fill" : ""}${items.length < 2 ? " is-single" : ""}`}>
      <div ref={list} className={`tabs-list${clip.start ? " is-clip-start" : ""}${clip.end ? " is-clip-end" : ""}`} role="tablist" aria-label={label} aria-orientation={orientation} onKeyDown={onKeyDown}>
        {items.map((item) => {
          const active = item.id === selected;
          return (
            <button key={item.id} type="button" role="tab" id={tabId(item.id)} className="tabs-tab" aria-selected={active} aria-controls={active && panels ? `${base}-panel` : undefined} aria-label={variant === "dots" ? item.label : undefined} title={variant === "dots" ? item.label : undefined} tabIndex={active ? 0 : -1} disabled={item.disabled} onClick={() => select(item.id)}>
              {variant !== "dots" && item.icon && <Icon name={item.icon} />}
              {variant !== "dots" && (
                <span className="tabs-label" title={item.label}>
                  {item.label}
                </span>
              )}
              {variant !== "dots" && item.badge !== undefined && (
                <Badge tone={active ? "main" : "neutral"} variant={active ? "solid" : "soft"}>
                  {item.badge}
                </Badge>
              )}
            </button>
          );
        })}
        {sliding && mark && <span className="tabs-indicator" aria-hidden="true" style={{ "--tabs-left": `${mark.left}px`, "--tabs-width": `${mark.width}px` } as CSSProperties} />}
      </div>
      {panels && (
        <div className="tabs-panel" role="tabpanel" id={`${base}-panel`} aria-labelledby={selected ? tabId(selected) : undefined} tabIndex={0} onWheel={onWheel} onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          <div key={selected} className="tabs-page" data-entered={entered}>
            {current?.content}
          </div>
        </div>
      )}
      {dots && variant !== "dots" && items.length > 1 && (
        <div className="tabs-dots" aria-hidden="true">
          {items.map((item) => (
            <button key={item.id} type="button" className="tabs-dot" aria-current={item.id === selected || undefined} title={item.label} tabIndex={-1} disabled={item.disabled} onClick={() => select(item.id)} />
          ))}
        </div>
      )}
    </div>
  );
}
