import type { Metadata } from "next";
import { Container } from "@/components/layouts/container";
import {
  LegalPageLayout,
  LegalParagraph,
  LegalSectionTitle,
} from "@/components/layouts/legal-page-layout";

export const metadata: Metadata = {
  title: "利用規約 | みらい議会＠多賀城市",
  description: "みらい議会＠多賀城市運営が提供する本サイトの利用条件について定めます。",
};

export default function Page() {
  return (
    <LegalPageLayout
      className="bg-transparent pt-24 md:pt-12"
      title="利用規約"
      enLabel="Terms of Service"
      description="みらい議会＠多賀城市運営が提供する本サイトの利用条件について定めます。"
    >
      <Container className="space-y-8">
        <p className="text-sm text-mirai-text-muted">
          最終更新日：2026年12月11日
        </p>
        <section className="space-y-4">
          <LegalSectionTitle>1. 運営主体について</LegalSectionTitle>
          <LegalParagraph>本サイト「みらい議会＠多賀城市」は、みらい議会＠多賀城市運営が個人で運営する非公式サイトです。多賀城市、多賀城市議会および政党・政治団体とは関係ありません。掲載内容は多賀城市議会公式サイト等の公開情報をもとに作成していますが、正確性・完全性を保証するものではありません。公式情報は必ず多賀城市議会公式サイトでご確認ください。</LegalParagraph>
        </section>
        <section className="space-y-4">
          <LegalSectionTitle>2. 提供内容</LegalSectionTitle>
          <LegalParagraph>本サイトは、多賀城市議会の議案・審議結果・一般質問等の公開情報を分かりやすく整理して掲載するものです。現在、AIインタビュー・AIチャット等のAI機能は提供していません。</LegalParagraph>
        </section>
        <section className="space-y-4">
          <LegalSectionTitle>3. 禁止事項</LegalSectionTitle>
          <LegalParagraph>本サイトの運営を妨げる行為、法令に違反する行為、その他運営が不適切と判断する行為を禁止します。</LegalParagraph>
        </section>
        <section className="space-y-4">
          <LegalSectionTitle>4. 免責事項</LegalSectionTitle>
          <LegalParagraph>掲載内容の正確性・完全性・最新性について保証しません。本サイトの利用により生じた損害について、運営は責任を負いません。公式情報は多賀城市議会公式サイトでご確認ください。</LegalParagraph>
        </section>
        <section className="space-y-4">
          <LegalSectionTitle>5. 知的財産権</LegalSectionTitle>
          <LegalParagraph>本サイトのプログラムはオープンソースライセンス（AGPL-3.0）に基づき公開されています。掲載データの出典は各ページに明記します。</LegalParagraph>
        </section>
        <section className="space-y-4">
          <LegalSectionTitle>6. 規約の変更</LegalSectionTitle>
          <LegalParagraph>本規約は必要に応じて変更されます。変更内容は本ページへの掲載をもって効力を生じます。</LegalParagraph>
        </section>
        <section className="space-y-4">
          <LegalSectionTitle>7. 準拠法</LegalSectionTitle>
          <LegalParagraph>本規約は日本法に準拠します。</LegalParagraph>
        </section>
      </Container>
    </LegalPageLayout>
  );
}
