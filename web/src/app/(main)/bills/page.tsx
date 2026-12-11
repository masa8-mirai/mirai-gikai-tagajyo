import type { Metadata } from "next";
import { AI_FEATURES_ENABLED } from "@/config/ai-features";
import { BillsListPage } from "@/features/bills/server/components/bills-list-page";
import type { BillsListSearchParams } from "@/features/bills/shared/utils/parse-bills-list-params";

export const metadata: Metadata = {
  title: "議案を検索する | みらい議会",
  description: AI_FEATURES_ENABLED
    ? "多賀城市議会に提出された議案を、審議状況やカテゴリから探せます。気になる議案にはAIインタビューで意見を届けられます。"
    : "議案を、審議状況やカテゴリから探せます。",
};

type Props = {
  searchParams: Promise<BillsListSearchParams>;
};

export default async function BillsPage({ searchParams }: Props) {
  return <BillsListPage searchParams={await searchParams} />;
}
