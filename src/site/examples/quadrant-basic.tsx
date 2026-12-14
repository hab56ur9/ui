import { Quadrant } from "ui";
import { Canvas, useText } from "../demo";

export default function Example() {
  const text = useText("quadrant-basic");
  return (
    <Canvas height={420}>
      <Quadrant title={text.title} x={{ label: text.effort, low: text.little, high: text.much }} y={{ label: text.impact, low: text.small, high: text.large }}>
        <Quadrant.Area corner="top-left" label={text.now} caption={text.nowNote} color={3} />
        <Quadrant.Area corner="top-right" label={text.plan} caption={text.planNote} color={1} />
        <Quadrant.Area corner="bottom-left" label={text.spare} caption={text.spareNote} />
        <Quadrant.Area corner="bottom-right" label={text.skip} caption={text.skipNote} />
        <Quadrant.Point x={0.2} y={0.75} label={text.cache} color={3} />
        <Quadrant.Point x={0.72} y={0.68} label={text.migrate} color={1} />
        <Quadrant.Point x={0.3} y={0.25} label={text.copy} />
      </Quadrant>
    </Canvas>
  );
}
