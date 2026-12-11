import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { About } from "@/components/top/about";
import { AboutFork } from "@/components/top/about-fork";
import { ComingSoonSection } from "@/components/top/coming-soon-section";
import { AI_FEATURES_ENABLED } from "@/config/ai-features";
import { getDifficultyLevel } from "@/features/bill-difficulty/server/loaders/get-difficulty-level";
import { BillDisclaimer } from "@/features/bills/client/components/bill-detail/bill-disclaimer";
import { BillSearchOverlay } from "@/features/bills/client/components/bill-search-overlay";
import { BillsByTagSection } from "@/features/bills/server/components/bills-by-tag-section";
import { CategoryTabs } from "@/features/bills/server/components/category-tabs";
import { FeaturedBillSection } from "@/features/bills/server/components/featured-bill-section";
import { InterviewOpenBillSection } from "@/features/bills/server/components/interview-open-bill-section";
import { PastSessionList } from "@/features/bills/server/components/past-session-list";
import { PreviousSessionSection } from "@/features/bills/server/components/previous-session-section";
import { getBillSearchData } from "@/features/bills/server/loaders/get-bill-search-data";
import { loadHomeData } from "@/features/bills/server/loaders/load-home-data";
import type { BillWithContent } from "@/features/bills/shared/types";
import { chatBillName } from "@/features/bills/shared/utils/chat-bill-name";
import { pickHomeSections } from "@/features/bills/shared/utils/pick-home-sections";
import { HomeChatClient } from "@/features/chat/client/components/home-chat-client";
import { CurrentDietSession } from "@/features/diet-sessions/client/components/current-diet-session";
import { getCurrentDietSession } from "@/features/diet-sessions/server/loaders/get-current-diet-session";
import { getLatestClosedDietSession } from "@/features/diet-sessions/server/loaders/get-latest-closed-diet-session";
import { routes } from "@/lib/routes";
import { getJapanTime } from "@/lib/utils/date";

/** カテゴリタブの「注目」から飛ばす先。 */
const FEATURED_ANCHOR = "featured";

export default async function Home() {
  const japanTime = getJapanTime();
  // ゆくゆくタグ機能がマージされたらBFFに統合する
  const [
    {
      billsByTag,
      featuredBills,
      interviewOpenBills,
      comingSoonBills,
      previousSessionData,
      pastSessions,
    },
    currentSession,
    latestClosedSession,
    currentDifficulty,
    searchData,
  ] = await Promise.all([
    loadHomeData(),
    getCurrentDietSession(japanTime),
    getLatestClosedDietSession(japanTime),
    getDifficultyLevel(),
    getBillSearchData(),
  ]);

  const inSession = currentSession !== null;

  const { tagGroups, shownBills, featuredBillIds } = pickHomeSections({
    billsByTag,
    featuredBills,
    interviewOpenBills,
    inSession,
  });

  const toBillChatContext = (bill: BillWithContent) => {
    return {
      name: chatBillName(bill),
      summary: bill.bill_content?.summary,
      tags: bill.tags?.map((tag) => tag.label) || [],
      isFeatured: featuredBillIds.has(bill.id),
    };
  };

  return (
    <>
      {/* ヒーロー画像（多賀城跡の門とあやめ園をイメージしたAI生成画像） */}
      <h1 className="sr-only">みらい議会＠多賀城市</h1>
      <Container className="pt-24 md:pt-5">
        <figure className="relative overflow-hidden rounded-2xl">
          <Image
            src="/img/hero_background.webp"
            alt="多賀城跡の門とあやめ園をイメージした風景"
            width={1920}
            height={1080}
            priority
            className="h-44 w-full object-cover sm:h-56 md:h-72"
          />
          <figcaption className="absolute right-2 bottom-2 rounded bg-black/75 px-2 py-1 text-xs text-white">
            AIが生成した画像です
          </figcaption>
        </figure>
      </Container>

      {/* 本日の国会セクション */}
      <CurrentDietSession
        session={currentSession}
        closedSession={latestClosedSession}
        now={japanTime}
      />

      <Container>
        <Link
          href={routes.questions() as Route}
          className="mt-4 flex flex-col gap-1 rounded-2xl border border-mirai-border bg-white px-5 py-4"
        >
          <span className="text-xs font-bold text-mirai-text-secondary">
            質問
          </span>
          <span className="text-lg font-bold text-primary-accent">
            一般質問
          </span>
          <span className="text-sm text-mirai-text">
            令和8年第1〜4回定例会の一般質問を議員ごとにまとめています（42名・97項目）
          </span>
        </Link>
        <div className="pt-4">
          <CategoryTabs
            billsByTag={billsByTag}
            featuredAnchor={inSession ? FEATURED_ANCHOR : undefined}
          />
        </div>
        {/* 検索の入口。キーワードとテーマの両方をモーダルに並べる */}
        <div className="flex justify-end pt-2">
          <BillSearchOverlay {...searchData} />
        </div>
      </Container>

      {/* 議案一覧セクション */}
      <Container className="">
        <div className="py-10">
          <main className="flex flex-col gap-16">
            {/*
              AIインタビュー受付中セクション。意見を出せる法案を最初に見せる。
              会期では絞らない（閉会中でも受付中なら案内する）ため、注目と違って
              inSession で出し分けない。
            */}
            {AI_FEATURES_ENABLED && (
              <InterviewOpenBillSection bills={interviewOpenBills} />
            )}

            {/*
              注目の議案は会期中だけ出す。閉会中に「注目」を掲げても、審議が
              動いていない期間の情報を強調することになる。
              なお getFeaturedBills はアクティブ会期が無いと全件スコープに
              落ちるので、データ側だけでは空にならない。
            */}
            {inSession && (
              <section id={FEATURED_ANCHOR}>
                <FeaturedBillSection bills={featuredBills} />
              </section>
            )}

            {/* タグ別議案一覧セクション（タグに紐づく議案を全件出す） */}
            <BillsByTagSection billsByTag={tagGroups} />

            {/* Coming soonセクション */}
            <ComingSoonSection bills={comingSoonBills} />
          </main>
        </div>
      </Container>

      {/* 前回の国会セクション（Archive） */}
      {(previousSessionData || pastSessions.length > 0) && (
        <div className="bg-mirai-surface-muted py-10">
          <Container>
            <div className="flex flex-col gap-10">
              {previousSessionData && (
                <PreviousSessionSection
                  session={previousSessionData.session}
                  bills={previousSessionData.bills}
                  totalBillCount={previousSessionData.totalBillCount}
                />
              )}
              <PastSessionList sessions={pastSessions} />
            </div>
          </Container>
        </div>
      )}

      <Container>
        {/* みらい議会とは セクション */}
        <About />

        {/* このサイトについて セクション */}
        <AboutFork />

        {/* 免責事項 */}
        <BillDisclaimer />
      </Container>

      {/* チャット機能 */}
      {AI_FEATURES_ENABLED && (
        <HomeChatClient
          currentDifficulty={currentDifficulty}
          bills={shownBills.map(toBillChatContext)}
        />
      )}
    </>
  );
}
