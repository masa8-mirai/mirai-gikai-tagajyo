"use client";

import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isInterviewPage } from "@/lib/page-layout-utils";
import { routes } from "@/lib/routes";
import { policyLinks, primaryLinks } from "./footer.config";

export function Footer({ lastUpdatedAt }: { lastUpdatedAt?: string | null }) {
  const pathname = usePathname();

  if (isInterviewPage(pathname)) {
    return null;
  }

  return (
    <footer className="bg-mirai-gradient text-slate-900">
      <div className="mx-auto flex w-full max-w-[500px] flex-col items-center px-6 py-14 pb-20 text-center">
        <FooterLogoSection />
        <FooterPrimaryLinks />
        <FooterPolicies />
        <FooterDisclaimer />
        <FooterLastUpdated lastUpdatedAt={lastUpdatedAt} />
        <FooterCopyright />
      </div>
    </footer>
  );
}

function FooterLogoSection() {
  return (
    <div className="flex flex-col items-center text-center mb-9">
      <Link href={routes.home()} aria-label="みらい議会＠多賀城市 トップページ">
        <Image
          src="/img/logo.svg"
          alt="みらい議会＠多賀城市"
          width={150}
          height={128}
          className="h-auto"
        />
      </Link>
    </div>
  );
}

function FooterPrimaryLinks() {
  return (
    <nav aria-label="主要リンク" className="w-full mb-5">
      <ul
        className="
      flex flex-col items-center gap-3 text-[14px] font-semibold text-slate-800
      md:flex-row md:justify-center md:gap-5
      "
      >
        {primaryLinks.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href as Route}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
              className="inline-block px-2 py-2.5 transition-colors hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const policyLinkClassName =
  "inline-block px-1.5 py-2 transition-colors hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900";

function FooterPolicies() {
  return (
    <div className="flex flex-col items-center text-[13px] font-semibold text-slate-800 mb-5">
      <ul className="flex flex-wrap justify-center gap-x-2 gap-y-1">
        {policyLinks.map((policy, index) => (
          <li key={policy.label} className="flex items-center gap-2">
            {policy.file ? (
              <a href={policy.href} className={policyLinkClassName}>
                {policy.label}
              </a>
            ) : (
              <Link
                href={policy.href as Route}
                target={policy.external ? "_blank" : undefined}
                rel={policy.external ? "noreferrer" : undefined}
                className={policyLinkClassName}
              >
                {policy.label}
              </Link>
            )}
            {index < policyLinks.length - 1 ? <span>｜</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterDisclaimer() {
  return (
    <div className="text-center text-[13px] leading-relaxed font-medium text-slate-800 mb-5">
      <p>これは政党チームみらいが運営しているものではありません</p>
      <p>
        本家「みらい議会」をフォークして作成した、多賀城市議会版の非公式サイトです
      </p>
    </div>
  );
}

function FooterCopyright() {
  return (
    <div className="text-center text-sm font-medium text-slate-800">
      © 2026 みらい議会＠多賀城市
    </div>
  );
}

function FooterLastUpdated({
  lastUpdatedAt,
}: {
  lastUpdatedAt?: string | null;
}) {
  if (!lastUpdatedAt) {
    return null;
  }
  return (
    <div className="text-center text-sm font-bold text-slate-800 mb-3">
      最終更新日時: {lastUpdatedAt}
    </div>
  );
}
