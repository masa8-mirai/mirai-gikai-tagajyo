import type { Metadata } from "next";
import { Container } from "@/components/layouts/container";
import {
  LegalPageLayout,
  LegalParagraph,
  LegalSectionTitle,
} from "@/components/layouts/legal-page-layout";

export const metadata: Metadata = {
  title: "プライバシーポリシー | みらい議会＠多賀城市",
  description: "みらい議会＠多賀城市運営における個人情報の取り扱いについてご説明します。",
};

export default function Page() {
  return (
    <LegalPageLayout
      className="bg-transparent pt-24 md:pt-12"
      title="プライバシーポリシー"
      enLabel="Privacy Policy"
      description="みらい議会＠多賀城市運営における個人情報の取り扱いについてご説明します。"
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
          <LegalSectionTitle>2. 取得する情報</LegalSectionTitle>
          <LegalParagraph>本サイトは、議案情報等の閲覧を目的としたサイトです。現在、AIインタビュー・AIチャット等のAI機能は提供していません。氏名・住所等の個人情報の入力を求める機能はありません。</LegalParagraph>
          <LegalParagraph>アクセス解析や表示設定（やさしい版／詳しい版の選択等）のために、Cookie等の技術を使用する場合があります。これらは個人を特定する目的では使用しません。</LegalParagraph>
        </section>
        <section className="space-y-4">
          <LegalSectionTitle>3. 利用目的</LegalSectionTitle>
          <LegalParagraph>取得した情報は、本サイトの運営・改善および不正利用の防止のためにのみ利用します。政策立案や広告配信等の目的で利用することはありません。</LegalParagraph>
        </section>
        <section className="space-y-4">
          <LegalSectionTitle>4. 第三者提供</LegalSectionTitle>
          <LegalParagraph>法令に基づく場合を除き、個人情報を第三者に開示・提供することはありません。</LegalParagraph>
        </section>
        <section className="space-y-4">
          <LegalSectionTitle>5. 保管期間</LegalSectionTitle>
          <LegalParagraph>取得した情報は、運営に必要な期間のみ保管し、不要となったものは適切な方法で削除します。</LegalParagraph>
        </section>
        <section className="space-y-4">
          <LegalSectionTitle>6. 改訂</LegalSectionTitle>
          <LegalParagraph>本ポリシーは必要に応じて改訂されます。改訂内容は本ページへの掲載をもって効力を生じます。</LegalParagraph>
        </section>
        <section className="space-y-4">
          <LegalSectionTitle>7. お問い合わせ</LegalSectionTitle>
          <LegalParagraph>個人情報に関するお問い合わせは、本サイトのGitHubリポジトリ（masa8-mirai/mirai-gikai-tagajyo）のIssue等からご連絡ください。</LegalParagraph>
        </section>
      </Container>
    </LegalPageLayout>
  );
}
