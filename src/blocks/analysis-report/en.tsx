import { Badge, BarChart, Callout, Card, CardGrid, CodeBlock, DataTable, Doc, DocSection, Figure, LineChart, Stat } from "ui";
import { newUsers, perClick, perImpression, spend, userRate } from "./data";

const DAYS = ["Mar 2", "Mar 3", "Mar 4", "Mar 5"];
const count = new Intl.NumberFormat("en-US");
const percent = (v: number) => `${v.toFixed(1)}%`;

const QUERY = `SELECT date(converted_at) AS day, count(*) AS conversions
FROM conversions
WHERE campaign_id = 1024
GROUP BY 1
ORDER BY 1`;

export function AnalysisReportEn() {
  return (
    <Doc
      title="Why the spring sign-up campaign missed its daily budget"
      summary="The campaign fell short of its daily budget from the third day. Targeting held new users to about 20,000 a day, and their conversion rate fell each day. We recommend starting the next run without targeting."
      meta={{ status: "final", authors: ["Growth team"], reviewers: ["Sales team"], date: "2026-03-09", version: "1.0" }}
    >
      <DocSection title="Summary">
        <Callout tone="info" title="Question">
          Why did the spring sign-up campaign miss its daily budget of ₩1,000,000, and what should the next run change?
        </Callout>
        <CardGrid>
          <Card>
            <Stat label="Four-day spend" value="₩3.445M" note="86% of the ₩4M budget" />
          </Card>
          <Card>
            <Stat label="Conversions per click" value="57.3%" note="Between 56% and 58% on all four days" />
          </Card>
          <Card>
            <Stat label="Conversions per impression" value="9.8% → 2.6%" note="First day to fourth day" />
          </Card>
          <Card>
            <Stat label="New users a day" value="32K → 22K" note="The daily budget needs 43K" />
          </Card>
        </CardGrid>
        <Callout tone="good" title="Answer">
          The conversion step worked as before. Targeting held the flow of new users to half of what the daily budget needs.
        </Callout>
      </DocSection>
      <DocSection title="Question and background">
        <p>The sales team said at the weekly meeting on March 6 that the spring sign-up campaign spent less than expected. This report informs the targeting and daily budget of the next run.</p>
        <p>The campaign ran from March 2 to March 5. The budget was ₩1,000,000 a day, and one conversion cost ₩150. The campaign targeted two interest audiences.</p>
      </DocSection>
      <DocSection title="What happened">
        <p>The campaign spent its full daily budget on the first two days. It spent ₩792,000 on the third day and ₩648,000 on the fourth.</p>
        <Figure caption="Spend by day. The daily budget is ₩1,000,000." height={220}>
          <BarChart points={spend} categories={DAYS} name="Spend" color={1} format={{ axis: (v) => `${v / 1000}K`, value: (v) => `₩${count.format(v)}` }} />
        </Figure>
      </DocSection>
      <DocSection title="Why it happened">
        <DocSection title="Hypothesis 1. More users failed the verification step">
          <p>
            <Badge tone="neutral">Rejected</Badge>
          </p>
          <p>Conversions per click stayed between 56% and 58% on all four days. Users who clicked the ad converted at the same rate as before. The value that fell is conversions per impression.</p>
          <Figure caption="Conversions per click and per impression by day" height={240}>
            <LineChart
              series={[
                { name: "Per click", color: 1, points: perClick },
                { name: "Per impression", color: 2, points: perImpression },
              ]}
              categories={DAYS}
              format={{ axis: (v) => `${v}%`, value: percent }}
            />
          </Figure>
        </DocSection>
        <DocSection title="Hypothesis 2. The targeted audience ran out">
          <p>
            <Badge tone="neutral">Rejected</Badge>
          </p>
          <p>On the fourth day, 21,700 users saw the ad for the first time. The audience still had unreached users.</p>
        </DocSection>
        <DocSection title="Hypothesis 3. New users and their conversion rate fell together">
          <p>
            <Badge tone="good">Confirmed</Badge>
          </p>
          <p>The daily budget needs 6,667 conversions a day. At a user conversion rate of 15.4%, that takes 43,000 new users. New users never exceeded 35,800 a day, and the user conversion rate fell from 25.8% to 9.9%.</p>
          <Figure caption="Users by the day they first saw the ad" height={220}>
            <BarChart points={newUsers} categories={DAYS} name="New users" color={1} format={{ axis: (v) => `${v / 1000}K`, value: (v) => count.format(v) }} />
          </Figure>
          <Figure caption="User conversion rate by the day users first saw the ad" height={220}>
            <BarChart points={userRate} categories={DAYS} name="User conversion rate" color={1} format={{ axis: (v) => `${v}%`, value: percent }} />
          </Figure>
        </DocSection>
        <DocSection title="Hypothesis 4. The number of impressions drives the user conversion rate">
          <p>
            <Badge tone="warning">Unverified</Badge>
          </p>
          <p>First-day users saw the ad 6.1 times each, and fourth-day users saw it 1.3 times. The conversion rate by impression count was not queried.</p>
        </DocSection>
      </DocSection>
      <DocSection title="Recommendations and next steps">
        <Figure kind="table" caption="Action, owner, due date and success measure">
          <DataTable
            columns={[{ label: "Action", wrap: true }, { label: "Owner" }, { label: "Due" }, { label: "Success measure", wrap: true }]}
            rows={[
              ["Start the next run without targeting", "Sales team", "Mar 16", "100% of the daily budget spent on all four days"],
              ["Query an audience's new users a day before signing a targeted deal", "Growth team", "Mar 13", "The proposal states the expected daily spend"],
              ["Query the user conversion rate by impression count", "Growth team", "Mar 20", "A verdict on hypothesis 4"],
            ]}
          />
        </Figure>
      </DocSection>
      <DocSection title="Limits and unknowns">
        <ul>
          <li>The data covers four days of one campaign. User conversion rates in other industries differ from these values.</li>
          <li>The reason the user conversion rate fell each day is unverified.</li>
          <li>41 conversions did not match an impression record.</li>
        </ul>
      </DocSection>
      <DocSection title="Appendix">
        <DocSection title="Definitions">
          <ul>
            <li>A new user is a user who saw this ad for the first time that day.</li>
            <li>The user conversion rate is the share of new users who converted during the run.</li>
            <li>All dates are in local time.</li>
          </ul>
        </DocSection>
        <DocSection title="Queries">
          <CodeBlock title="Conversions by day" lang="sql" code={QUERY} />
        </DocSection>
        <DocSection title="Full table">
          <Figure kind="table" caption="Impressions, clicks and conversions by day">
            <DataTable
              columns={[{ label: "Day" }, { label: "Impressions", numeric: true }, { label: "Clicks", numeric: true }, { label: "Conversions", numeric: true }, { label: "New users", numeric: true }, { label: "User conversion rate", numeric: true }]}
              rows={[
                ["Mar 2", "68,300", "11,500", "6,693", "32,400", "25.8%"],
                ["Mar 3", "123,600", "11,590", "6,673", "35,800", "15.4%"],
                ["Mar 4", "170,300", "9,450", "5,280", "24,900", "10.6%"],
                ["Mar 5", "166,200", "7,570", "4,320", "21,700", "9.9%"],
              ]}
            />
          </Figure>
        </DocSection>
      </DocSection>
    </Doc>
  );
}
