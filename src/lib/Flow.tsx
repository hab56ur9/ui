import { Children, createContext, isValidElement, useContext, type CSSProperties, type ReactElement, type ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { useEnter } from "./MotionScope";

export type FlowTone = "neutral" | "main" | "good" | "warning" | "critical";
export type FlowProps = { label: string; children: ReactNode };
export type FlowStepProps = { label: ReactNode; caption?: ReactNode; icon?: IconName; tone?: FlowTone; children?: ReactNode };
export type FlowForkProps = { children: ReactNode };
export type FlowBranchProps = { ends?: boolean; children: ReactNode };

const Order = createContext(0);

const ordered = (children: ReactNode, base: number) =>
  Children.toArray(children).map((child, i) => (
    <Order.Provider key={i} value={base + i}>
      {child}
    </Order.Provider>
  ));

function FlowRoot({ label, children }: FlowProps) {
  return (
    <ol className="flow" aria-label={label}>
      {ordered(children, 0)}
    </ol>
  );
}

function FlowStep({ label, caption, icon, tone = "neutral", children }: FlowStepProps) {
  const { enter, row } = useEnter();
  const order = useContext(Order);
  return (
    <li className={`flow-step is-tone-${tone}`} data-motion={enter} style={row(order)}>
      <span className="flow-marker" aria-hidden="true">
        {icon && <Icon name={icon} size="sm" />}
      </span>
      <div className="flow-text">
        <strong className="flow-label">{label}</strong>
        {caption && <span className="flow-caption">{caption}</span>}
        {children && <div className="flow-body">{children}</div>}
      </div>
    </li>
  );
}

function FlowBranch({ ends = false, children }: FlowBranchProps) {
  const order = useContext(Order);
  return <ol className={ends ? "flow-branch is-ended" : "flow-branch"}>{ordered(children, order)}</ol>;
}

function FlowFork({ children }: FlowForkProps) {
  const order = useContext(Order);
  const branches = Children.toArray(children).filter((child): child is ReactElement<FlowBranchProps> => isValidElement(child) && child.type === FlowBranch);
  const lastJoined = branches.map((branch) => !branch.props.ends).lastIndexOf(true);
  const spans = { "--flow-branches": branches.length, "--flow-split": branches.length - 1, "--flow-join": Math.max(lastJoined, 0) } as CSSProperties;
  return (
    <li className={lastJoined < 0 ? "flow-fork is-open" : "flow-fork"} style={spans}>
      <div className="flow-branches">
        {branches.map((branch, i) => (
          <Order.Provider key={i} value={order + 1}>
            {branch}
          </Order.Provider>
        ))}
      </div>
    </li>
  );
}

export const Flow = Object.assign(FlowRoot, { Step: FlowStep, Fork: FlowFork, Branch: FlowBranch });
