import type { ReactNode } from "react";
import { Icon } from "./Icon";

export type DisclosureProps = { title: ReactNode; defaultOpen?: boolean; children: ReactNode };

export function Disclosure({ title, defaultOpen = false, children }: DisclosureProps) {
  return (
    <details className="disclosure" open={defaultOpen}>
      <summary className="disclosure-summary">
        <span className="disclosure-mark is-closed">
          <Icon name="chevron-right" size="sm" />
        </span>
        <span className="disclosure-mark is-open">
          <Icon name="chevron-down" size="sm" />
        </span>
        <span className="disclosure-title">{title}</span>
      </summary>
      <div className="disclosure-body">{children}</div>
    </details>
  );
}
