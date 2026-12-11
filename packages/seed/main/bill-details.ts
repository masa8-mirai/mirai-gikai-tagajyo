// 議案の概要（公式件名から自明な補完のみ）
// 多賀城市議会公式サイトの議案一覧には概要欄がないため、公式概要は未収集。
// ここでは件名の言い換えにとどめ、推測による補完はしない。

export interface BillDetail {
  summary: string;
  department?: string;
}

/** 会期slug -> 公式議案一覧URL */
export const billDetailSources: Record<string, string> = {
  "tagajo-r8-1":
    "https://www.city.tagajo.miyagi.jp/gikai/shise/shigikai/terekai/gian.html",
  "tagajo-r8-2":
    "https://www.city.tagajo.miyagi.jp/gikai/shise/shigikai/terekai/gian.html",
  "tagajo-r8-3":
    "https://www.city.tagajo.miyagi.jp/gikai/shise/shigikai/terekai/gian.html",
  "tagajo-r8-4":
    "https://www.city.tagajo.miyagi.jp/gikai/shise/shigikai/terekai/gian.html",
};

/** 会期slug -> 議案番号ラベル -> 公式概要（未収集のため空） */
export const billDetails: Record<string, Record<string, BillDetail>> = {
  "tagajo-r8-1": {},
  "tagajo-r8-2": {},
  "tagajo-r8-3": {},
  "tagajo-r8-4": {},
};

/**
 * 件名そのものから内容が自明な議案の概要。
 * 公式件名の言い換えにとどめ、確認できない詳細は加えない。
 */
export function genericBillDetail(name: string): BillDetail | null {
  const clean = name.replace(/^(議案|報告)第\d+号\s*/, "");
  if (/補正予算|当初予算|予算について$/.test(clean)) {
    return { summary: `${clean}に関する予算案です。` };
  }
  if (/決算の認定|決算認定/.test(clean)) {
    return {
      summary: `${clean}について、議会の認定を求めるものです。`,
    };
  }
  if (/意見書の提出について$/.test(clean)) {
    return {
      summary: `「${clean.replace(/意見書の提出について$/, "")}」について、多賀城市議会として意見書を提出するものです。`,
    };
  }
  if (/専決処分の承認/.test(clean)) {
    return {
      summary:
        "市長が専決処分した事項について、議会の承認を求めるものです。",
    };
  }
  if (/^専決処分の報告/.test(clean)) {
    return { summary: "市長が専決処分した事項の報告です。" };
  }
  if (/繰越.*計算書/.test(clean)) {
    return { summary: `${clean}の報告です。` };
  }
  if (/(任命|選任|推薦|同意を求める|意見を求める)/.test(clean)) {
    return {
      summary: `${clean}に関する人事案件です。`,
    };
  }
  if (/条例を廃止する条例/.test(clean)) {
    return { summary: `${clean}です。` };
  }
  if (/条例の一部を改正する条例/.test(clean)) {
    return { summary: `${clean}です。` };
  }
  if (/条例について$/.test(clean)) {
    return { summary: `${clean.replace(/について$/, "")}を定めるものです。` };
  }
  if (/訴えの提起/.test(clean)) {
    return { summary: `${clean}に関するものです。` };
  }
  if (/契約/.test(clean)) {
    return { summary: `${clean}に関するものです。` };
  }
  return null;
}
