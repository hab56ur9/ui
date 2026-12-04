import { Badge, BarChart, Callout, Card, CardGrid, CodeBlock, DataTable, Doc, DocSection, Figure, LineChart, Stat } from "ui";
import { newUsers, perClick, perImpression, spend, userRate } from "./data";

const DAYS = ["3/2", "3/3", "3/4", "3/5"];
const count = new Intl.NumberFormat("ko-KR");
const percent = (v: number) => `${v.toFixed(1)}%`;

const QUERY = `SELECT date(converted_at) AS day, count(*) AS conversions
FROM conversions
WHERE campaign_id = 1024
GROUP BY 1
ORDER BY 1`;

export function AnalysisReportKo() {
  return (
    <Doc
      title="봄 가입 캠페인이 일예산을 채우지 못한 이유"
      summary="캠페인은 셋째 날부터 일예산에 못 미쳤습니다. 원인은 타게팅 때문에 새로 들어오는 유저가 하루 2만 명대로 줄었고, 그 유저의 전환율이 날마다 낮아진 것입니다. 다음 집행은 타게팅 없이 시작하기를 권합니다."
      meta={{ status: "final", authors: ["그로스 팀"], reviewers: ["세일즈 팀"], date: "2026-03-09", version: "1.0" }}
    >
      <DocSection title="요약">
        <Callout tone="info" title="질문">
          봄 가입 캠페인은 왜 일예산 100만 원을 채우지 못했고, 다음 집행에서 무엇을 바꿔야 합니까?
        </Callout>
        <CardGrid>
          <Card>
            <Stat label="나흘 소진" value="344.5만 원" note="예산 400만 원의 86%" />
          </Card>
          <Card>
            <Stat label="클릭당 전환율" value="57.3%" note="나흘 동안 56%에서 58% 사이" />
          </Card>
          <Card>
            <Stat label="노출당 전환율" value="9.8% → 2.6%" note="첫날에서 넷째 날" />
          </Card>
          <Card>
            <Stat label="하루 새 유저" value="3.2만 → 2.2만" note="일예산에는 4.3만 명이 필요" />
          </Card>
        </CardGrid>
        <Callout tone="good" title="답">
          전환 단계는 정상이었습니다. 타게팅이 새 유저 유입을 일예산에 필요한 수의 절반으로 묶었습니다.
        </Callout>
      </DocSection>
      <DocSection title="질문과 배경">
        <p>세일즈 팀은 3월 6일 주간 회의에서 봄 가입 캠페인의 소진이 기대보다 낮다고 말했습니다. 이 문서는 다음 집행의 타게팅과 일예산을 정하는 데 쓰입니다.</p>
        <p>캠페인은 3월 2일부터 3월 5일까지 집행됐습니다. 예산은 하루 100만 원이고 전환 한 건의 단가는 150원입니다. 캠페인은 관심사 오디언스 두 개를 타게팅했습니다.</p>
      </DocSection>
      <DocSection title="무슨 일이 있었나">
        <p>캠페인은 첫 이틀 동안 일예산을 채웠습니다. 셋째 날은 79만 원, 넷째 날은 65만 원을 소진했습니다.</p>
        <Figure caption="일자별 소진액. 일예산은 100만 원입니다." height={220}>
          <BarChart points={spend} categories={DAYS} name="소진액" color={1} format={{ axis: (v) => `${v / 10000}만`, value: (v) => `${count.format(v)}원` }} />
        </Figure>
      </DocSection>
      <DocSection title="왜 그랬나">
        <DocSection title="가설 1. 인증 단계에서 실패가 늘었다">
          <p>
            <Badge tone="neutral">기각</Badge>
          </p>
          <p>클릭당 전환율은 나흘 동안 56%에서 58% 사이였습니다. 광고를 클릭한 유저는 전과 같은 비율로 전환했습니다. 떨어진 값은 노출당 전환율입니다.</p>
          <Figure caption="일자별 클릭당 전환율과 노출당 전환율" height={240}>
            <LineChart
              series={[
                { name: "클릭당 전환율", color: 1, points: perClick },
                { name: "노출당 전환율", color: 2, points: perImpression },
              ]}
              categories={DAYS}
              format={{ axis: (v) => `${v}%`, value: percent }}
            />
          </Figure>
        </DocSection>
        <DocSection title="가설 2. 타게팅한 유저 풀이 고갈됐다">
          <p>
            <Badge tone="neutral">기각</Badge>
          </p>
          <p>광고를 처음 보는 유저는 넷째 날에도 21,700명 들어왔습니다. 유저 풀은 남아 있었습니다.</p>
        </DocSection>
        <DocSection title="가설 3. 새 유저 유입과 유저 전환율이 함께 낮아졌다">
          <p>
            <Badge tone="good">확인</Badge>
          </p>
          <p>일예산은 하루 6,667건의 전환을 요구합니다. 유저 전환율 15.4%에서는 새 유저 43,000명이 필요합니다. 하루 새 유저는 35,800명을 넘지 못했고, 유저 전환율은 25.8%에서 9.9%로 낮아졌습니다.</p>
          <Figure caption="광고를 처음 본 날짜별 유저 수" height={220}>
            <BarChart points={newUsers} categories={DAYS} name="새 유저" color={1} format={{ axis: (v) => `${v / 10000}만`, value: (v) => `${count.format(v)}명` }} />
          </Figure>
          <Figure caption="광고를 처음 본 날짜별 유저 전환율" height={220}>
            <BarChart points={userRate} categories={DAYS} name="유저 전환율" color={1} format={{ axis: (v) => `${v}%`, value: percent }} />
          </Figure>
        </DocSection>
        <DocSection title="가설 4. 노출 횟수가 유저 전환율의 차이를 만든다">
          <p>
            <Badge tone="warning">미확인</Badge>
          </p>
          <p>첫날 유저는 광고를 한 명당 6.1회 봤고, 넷째 날 유저는 1.3회 봤습니다. 노출 횟수별 전환율은 조회하지 않았습니다.</p>
        </DocSection>
      </DocSection>
      <DocSection title="권고와 다음 단계">
        <Figure kind="table" caption="조치, 담당, 기한, 성공 기준">
          <DataTable
            columns={[{ label: "조치", wrap: true }, { label: "담당" }, { label: "기한" }, { label: "성공 기준", wrap: true }]}
            rows={[
              ["다음 집행을 타게팅 없이 시작합니다", "세일즈 팀", "3/16", "나흘 모두 일예산 100% 소진"],
              ["타게팅 계약은 오디언스의 하루 새 유저 수를 먼저 조회합니다", "그로스 팀", "3/13", "제안서에 예상 일 소진 기재"],
              ["노출 횟수별 유저 전환율을 조회합니다", "그로스 팀", "3/20", "가설 4 판정"],
            ]}
          />
        </Figure>
      </DocSection>
      <DocSection title="한계와 미확인">
        <ul>
          <li>캠페인 한 건의 나흘 치 데이터입니다. 다른 업종의 유저 전환율은 이 값과 다릅니다.</li>
          <li>유저 전환율이 날마다 낮아진 이유는 확인되지 않았습니다.</li>
          <li>전환 41건은 노출 기록과 매칭되지 않았습니다.</li>
        </ul>
      </DocSection>
      <DocSection title="부록">
        <DocSection title="집계 정의">
          <ul>
            <li>새 유저는 그날 이 광고를 처음 본 유저입니다.</li>
            <li>유저 전환율은 새 유저 가운데 집행 기간 안에 전환한 유저의 비율입니다.</li>
            <li>모든 날짜는 현지 시간 기준입니다.</li>
          </ul>
        </DocSection>
        <DocSection title="쿼리">
          <CodeBlock title="일자별 전환" lang="sql" code={QUERY} />
        </DocSection>
        <DocSection title="전체 표">
          <Figure kind="table" caption="일자별 노출, 클릭, 전환">
            <DataTable
              columns={[{ label: "날짜" }, { label: "노출", numeric: true }, { label: "클릭", numeric: true }, { label: "전환", numeric: true }, { label: "새 유저", numeric: true }, { label: "유저 전환율", numeric: true }]}
              rows={[
                ["3/2", "68,300", "11,500", "6,693", "32,400", "25.8%"],
                ["3/3", "123,600", "11,590", "6,673", "35,800", "15.4%"],
                ["3/4", "170,300", "9,450", "5,280", "24,900", "10.6%"],
                ["3/5", "166,200", "7,570", "4,320", "21,700", "9.9%"],
              ]}
            />
          </Figure>
        </DocSection>
      </DocSection>
    </Doc>
  );
}
