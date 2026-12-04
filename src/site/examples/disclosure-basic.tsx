import { CodeBlock, Disclosure } from "ui";
import { useText } from "../demo";

const QUERY = `SELECT date(converted_at) AS day, count(*) AS conversions
FROM conversions
GROUP BY 1
ORDER BY 1`;

export default function Example() {
  const text = useText("disclosure-basic");
  return (
    <div>
      <Disclosure title={text.query}>
        <CodeBlock lang="sql" code={QUERY} />
      </Disclosure>
      <Disclosure title={text.definitions} defaultOpen>
        <p>{text.definitionBody}</p>
      </Disclosure>
    </div>
  );
}
