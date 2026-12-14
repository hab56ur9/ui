import { Badge, Flow } from "ui";
import { useText } from "../demo";

export default function Example() {
  const text = useText("flow-fork");
  return (
    <Flow label={text.label}>
      <Flow.Step label={text.alert} caption={text.alertNote} tone="main" icon="bell" />
      <Flow.Fork>
        <Flow.Branch ends>
          <Flow.Step label={text.deployGuess} />
          <Flow.Step label={text.dropped} caption={text.deployCheck} tone="critical" icon="close" />
        </Flow.Branch>
        <Flow.Branch>
          <Flow.Step label={text.trafficGuess} />
          <Flow.Step label={text.kept} caption={text.trafficCheck} tone="good" icon="check" />
        </Flow.Branch>
      </Flow.Fork>
      <Flow.Step label={text.fix} caption={text.fixNote} tone="main" icon="check">
        <Badge tone="good">{text.resolved}</Badge>
      </Flow.Step>
    </Flow>
  );
}
