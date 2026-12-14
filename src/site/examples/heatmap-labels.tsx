import { Heatmap } from "ui";
import { Canvas, useFmt, useText } from "../demo";

const values = [
  [42, 18, 7],
  [25, 31, 12],
  [9, 14, 0],
];

export default function Example() {
  const text = useText("heatmap-labels");
  const fmt = useFmt();
  return (
    <Canvas height={260}>
      <Heatmap rows={text.rows} columns={text.columns} values={values} format={{ value: fmt.count, column: (column) => column }} zeroIsEmpty labels />
    </Canvas>
  );
}
