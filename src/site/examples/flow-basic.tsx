import { Flow } from "ui";
import { useText } from "../demo";

export default function Example() {
  const text = useText("flow-basic");
  return (
    <Flow label={text.label}>
      <Flow.Step label={text.build} caption={text.buildNote} tone="main" icon="box" />
      <Flow.Step label={text.test} caption={text.testNote} />
      <Flow.Step label={text.review} caption={text.reviewNote} />
      <Flow.Step label={text.deploy} caption={text.deployNote} tone="main" icon="check" />
    </Flow>
  );
}
