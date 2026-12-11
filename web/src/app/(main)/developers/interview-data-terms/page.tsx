import type { Metadata } from "next";
import { Container } from "@/components/layouts/container";
import {
  LegalPageLayout,
  LegalParagraph,
  LegalSectionTitle,
} from "@/components/layouts/legal-page-layout";

export const metadata: Metadata = {
  title: "AIインタビューデータ利用規約 | みらい議会＠多賀城市",
  description: "みらい議会＠多賀城市運営におけるAIインタビューデータの取り扱いについて定めます。",
};

export default function Page() {
  return (
    <LegalPageLayout
      className="bg-transparent pt-24 md:pt-12"
      title="AIインタビューデータ利用規約"
      enLabel="Interview Data Terms"
      description="みらい議会＠多賀城市運営におけるAIインタビューデータの取り扱いについて定めます。"
    >
      <Container className="space-y-8">
        <p className="text-sm text-mirai-text-muted">
          最終更新日：2026年12月11日
        </p>
        <section className="space-y-4">
          <LegalSectionTitle>1. 現在の提供状況</LegalSectionTitle>
          <LegalParagraph>本サイトでは現在、AIインタビュー機能を提供しておらず、インタビューデータの収集・オープンデータ公開も行っていません。</LegalParagraph>
          <LegalParagraph>本サイト「みらい議会＠多賀城市」は、みらい議会＠多賀城市運営が個人で運営する非公式サイトです。多賀城市、多賀城市議会および政党・政治団体とは関係ありません。掲載内容は多賀城市議会公式サイト等の公開情報をもとに作成していますが、正確性・完全性を保証するものではありません。公式情報は必ず多賀城市議会公式サイトでご確認ください。</LegalParagraph>
        </section>
        <section className="space-y-4">
          <LegalSectionTitle>2. 将来提供する場合</LegalSectionTitle>
          <LegalParagraph>将来AIインタビュー機能を提供する場合は、収集する情報、利用目的、公開範囲、データ利用条件をあらかじめ本ページ等で明示し、利用者の同意を得た上で実施します。</LegalParagraph>
        </section>
        <section className="space-y-4">
          <LegalSectionTitle>3. お問い合わせ</LegalSectionTitle>
          <LegalParagraph>本規約に関するお問い合わせは、本サイトのGitHubリポジトリ（masa8-mirai/mirai-gikai-tagajyo）のIssue等からご連絡ください。</LegalParagraph>
        </section>
      </Container>
    </LegalPageLayout>
  );
}
