import { CardGrid, Level } from "ui";
import { Panel, useText } from "../demo";

export default function Example() {
  const text = useText("level-basic");
  return (
    <CardGrid>
      <Panel>
        <Level value={1} label={text.low} />
      </Panel>
      <Panel>
        <Level value={2} label={text.medium} color={2} />
      </Panel>
      <Panel>
        <Level value={4} max={5} label={text.high} color={3} />
      </Panel>
    </CardGrid>
  );
}
