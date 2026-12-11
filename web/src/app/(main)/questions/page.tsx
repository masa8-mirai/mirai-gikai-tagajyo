import { QuestionsPage } from "@/features/questions/client/components/questions-page";

export const metadata = {
  title: "一般質問 | みらい議会＠多賀城市",
  description:
    "令和8年第1〜4回定例会の一般質問を議員ごとにまとめています。出典は多賀城市議会公式サイトのみです。答弁要旨は未収集です。",
};

export default function Page() {
  return <QuestionsPage />;
}
