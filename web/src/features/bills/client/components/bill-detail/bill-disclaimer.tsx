import { LinkButton } from "@/components/top/link-button";
import { AI_FEATURES_ENABLED } from "@/config/ai-features";
import { EXTERNAL_LINKS } from "@/config/external-links";

export function BillDisclaimer() {
  return (
    <div className="space-y-6 pt-4 pb-10">
      {/* データの出典について */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-black">掲載コンテンツについて</h3>
        <p className="text-xs leading-relaxed text-mirai-text-note">
          掲載されている議案情報は、多賀城市議会に提出された議案などの公開情報（多賀城市議会公式サイト）を基に整理したものです。市長提出議案と議員提出議案・意見書案を対象としております。第4回定例会は会期中のため、審議結果は未公表です。
        </p>
        <p className="text-xs leading-relaxed text-mirai-text-note">
          「AI自動生成版」の記事は、AIが作成した解説を人によるレビューを経ずに掲載しています。議員が提出した議案（議員提出議案）には、タイトル下に「議員提出」と表示しています。
        </p>
      </div>

      {/* 掲載コンテンツについての免責事項 */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-black">免責事項</h3>
        <p className="text-xs leading-relaxed text-mirai-text-note">
          本サイトで公開する情報は、可能な限り正確かつ最新の情報を反映するよう努めていますが、その正確性・完全性・即時性について保証するものではありません。
          {AI_FEATURES_ENABLED
            ? "また、AIチャットは不正確または誤解を招く回答を生成する可能性があります。"
            : ""}
          正確な情報は、公式文書や一次資料をご確認ください。
        </p>
      </div>

      <LinkButton
        href={EXTERNAL_LINKS.FAQ}
        icon={{
          src: "/icons/question-bubble.svg",
          alt: "note",
          width: 22,
          height: 22,
        }}
      >
        よくある質問
      </LinkButton>
    </div>
  );
}
