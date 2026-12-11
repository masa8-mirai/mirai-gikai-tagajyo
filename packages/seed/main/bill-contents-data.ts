import { tagajoBillMeta } from "./data";
import { genericBillDetail } from "./bill-details";
import { questionEntries } from "./questions-data";

// 多賀城市議会 令和8年第1〜4回定例会の議案コンテンツ
// 件名・審議結果は多賀城市議会公式サイトの公開情報に基づく。
// 概要は公式件名から自明な補完のみで、推測による詳細は記載していない。
export interface BillContentData {
  bill_name: string;
  difficulty_level: "normal" | "hard";
  title: string;
  summary: string;
  content: string;
}

function questionsContent(sessionName: string): string {
  const entries = questionEntries.filter((e) => e.session === sessionName);
  const body = entries
    .map(
      (e) =>
        `### ${e.name}（${e.party}・${e.date}）\n${e.items.map((i) => `- ${i}`).join("\n")}`
    )
    .join("\n\n");
  return `# 一般質問（${sessionName}）\n\n代表質疑は多賀城市議会公式サイトに掲載がありません。一般質問の質問項目は公式サイトの一般質問者一覧（PDF）に基づきます。\n\n答弁要旨は未収集です。推測で記載していないため、答弁の内容は公式サイトの会議録等でご確認ください。\n\n## 質問項目\n\n${body}\n\n## 出典\n\n多賀城市議会公式サイト「一般質問者一覧」 https://www.city.tagajo.miyagi.jp/gikai/shise/shigikai/terekai/ichiran.html`;
}

export const billContentsWithBillName: BillContentData[] = tagajoBillMeta.map(
  (meta) => {
    if (meta.numberLabel === "質問") {
      const entries = questionEntries.filter(
        (e) => e.session === meta.sessionName
      );
      const itemCount = entries.reduce((s, e) => s + e.items.length, 0);
      return {
        bill_name: meta.name,
        difficulty_level: "normal" as const,
        title: meta.name,
        summary: `${meta.sessionName}の一般質問（${entries.length}名・${itemCount}項目）の質問項目一覧です。答弁要旨は未収集です。`,
        content: questionsContent(meta.sessionName),
      };
    }
    const detail = genericBillDetail(meta.title);
    const resultText = meta.result
      ? `審議結果は「${meta.result}」です（${meta.resultNote}）。`
      : "審議結果は未公表です（会期中、2026年12月11日時点）。";
    return {
      bill_name: meta.name,
      difficulty_level: "normal" as const,
      title: meta.title,
      summary: `${meta.numberLabel}。${meta.sessionName}に提出されました。${resultText}`,
      content: `# ${meta.title}\n\n## 基本情報\n\n- 議案番号: ${meta.numberLabel}\n- 会期: ${meta.sessionName}（多賀城市議会）\n- 提出区分: ${meta.proposalType === "cabinet" ? "市長提出" : "議員提出"}\n- 提出日: ${meta.proposedDate}\n${detail ? `\n## 概要\n\n${detail.summary}\n` : ""}\n## 審議結果\n\n${meta.result ? `**${meta.result}**（${meta.resultNote}）` : meta.resultNote}\n\n## 出典\n\n多賀城市議会公式サイト「議案・意見書案一覧」 ${meta.sourceUrl}`,
    };
  }
);

export function createBillContents(
  insertedBills: { id: string; name: string }[]
) {
  return billContentsWithBillName.map((content) => {
    const bill = insertedBills.find((b) => b.name === content.bill_name);
    if (!bill) {
      throw new Error(`Bill not found for content: ${content.bill_name}`);
    }
    return {
      bill_id: bill.id,
      difficulty_level: content.difficulty_level,
      title: content.title,
      summary: content.summary,
      content: content.content,
    };
  });
}
