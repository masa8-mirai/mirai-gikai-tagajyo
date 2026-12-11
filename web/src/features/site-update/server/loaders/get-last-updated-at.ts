import "server-only";
import { createAdminClient } from "@mirai-gikai/supabase";
import { unstable_cache } from "next/cache";

/**
 * サイトの最終更新日時（議案・議案コンテンツの最新 updated_at）。
 * データを更新すれば自動で新しい日時になる。取得失敗時は null。
 */
const _getCachedLastUpdatedAt = unstable_cache(
  async (): Promise<string | null> => {
    try {
      const supabase = createAdminClient();
      const [bills, contents] = await Promise.all([
        supabase
          .from("bills")
          .select("updated_at")
          .order("updated_at", { ascending: false })
          .limit(1)
          .maybeSingle(),
        supabase
          .from("bill_contents")
          .select("updated_at")
          .order("updated_at", { ascending: false })
          .limit(1)
          .maybeSingle(),
      ]);
      const candidates = [bills.data?.updated_at, contents.data?.updated_at]
        .filter((v): v is string => Boolean(v))
        .sort();
      return candidates.at(-1) ?? null;
    } catch (error) {
      console.error("Failed to fetch last updated at:", error);
      return null;
    }
  },
  ["site-last-updated-at"],
  { revalidate: 600 }
);

export async function getLastUpdatedAt(): Promise<string | null> {
  return _getCachedLastUpdatedAt();
}

/** ISO日時を日本時間の「YYYY年M月D日 HH:MM」に整形する */
export function formatLastUpdatedAt(iso: string): string {
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(iso));
}
