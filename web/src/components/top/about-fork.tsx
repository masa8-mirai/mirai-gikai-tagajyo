import { EXTERNAL_LINKS } from "@/config/external-links";
import { LinkButton } from "./link-button";

export function AboutFork() {
  return (
    <div className="py-10">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-primary-accent">
            このサイトについて
          </h2>
          <p className="text-sm font-bold text-primary-accent">
            みらい議会＠多賀城市（フォーク版）について
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <p className="text-[15px] leading-[28px] text-black">
              「みらい議会＠多賀城市」は、本家「みらい議会」のオープンソースをフォークして作成した、多賀城市議会の議案をわかりやすく伝える非公式サイトです。掲載データは多賀城市議会公式サイトの公開情報に基づいています。
            </p>
            <p className="text-[15px] leading-[28px] text-black">
              これは政党チームみらいが運営しているものではありません。
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <LinkButton
              href={EXTERNAL_LINKS.MIRAI_GIKAI_OFFICIAL}
              icon={{
                src: "/icons/info-icon.svg",
                alt: "",
                width: 23,
                height: 22,
              }}
            >
              本家「みらい議会」を見る
            </LinkButton>

            <LinkButton
              href="https://www.city.tagajo.miyagi.jp/gikai/shise/shigikai/terekai/gian.html"
              icon={{
                src: "/icons/info-icon.svg",
                alt: "",
                width: 23,
                height: 22,
              }}
            >
              多賀城市議会公式サイト
            </LinkButton>

            <LinkButton
              href={EXTERNAL_LINKS.GITHUB_REPO}
              icon={{
                src: "/icons/info-icon.svg",
                alt: "",
                width: 23,
                height: 22,
              }}
            >
              ソースコード（GitHub）
            </LinkButton>
          </div>
        </div>
      </div>
    </div>
  );
}
