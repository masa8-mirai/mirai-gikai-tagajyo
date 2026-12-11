import type { DifficultyLevelEnum } from "@/features/bill-difficulty/shared/types";
import { findBillContentByDifficulty } from "../../repositories/bill-repository";

/**
 * 指定された難易度の議案コンテンツを取得
 * @param billId 議案ID
 * @param difficultyLevel 難易度レベル
 *
 * 詳しい版（hard）のコンテンツが無い議案では、やさしい版（normal）を
 * 代わりに返す。多賀城市議会の議案は normal のみ登録されているため、
 * これが無いと詳しい版のページが空になってしまう。
 */
export async function getBillContentWithDifficulty(
  billId: string,
  difficultyLevel: DifficultyLevelEnum
) {
  const content = await findBillContentByDifficulty(billId, difficultyLevel);
  if (content || difficultyLevel === "normal") {
    return content;
  }
  return findBillContentByDifficulty(billId, "normal");
}
