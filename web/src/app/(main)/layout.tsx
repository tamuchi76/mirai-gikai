import Link from "next/link";
import type { ReactNode } from "react";

const REPO = "https://github.com/tamuchi76/mirai-gikai/tree/kumagaya";

export default function MainGroupLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-[#f7f4ee] text-neutral-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:bg-white focus:p-3 focus:font-bold focus:text-[#14532d] focus:underline"
      >
        本文へ移動
      </a>
      <header className="border-b-2 border-[#14532d] bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4">
          <Link
            href="/"
            className="text-xl font-bold text-[#14532d] underline-offset-4 hover:underline"
          >
            みらい議会＠熊谷市
          </Link>
          <nav aria-label="サイト内">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 font-bold">
              <li>
                <Link
                  className="text-[#14532d] underline underline-offset-4"
                  href="/bills"
                >
                  議案一覧
                </Link>
              </li>
              <li>
                <Link
                  className="text-[#14532d] underline underline-offset-4"
                  href="/terms"
                >
                  利用規約
                </Link>
              </li>
              <li>
                <Link
                  className="text-[#14532d] underline underline-offset-4"
                  href="/privacy"
                >
                  プライバシーポリシー
                </Link>
              </li>
              <li>
                <a
                  className="text-[#14532d] underline underline-offset-4"
                  href={`${REPO}/issues`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  誤りの報告（GitHub Issues・外部リンク）
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <footer className="border-t-2 border-[#14532d] bg-white">
        <div className="mx-auto max-w-5xl space-y-3 px-4 py-8 leading-8 text-neutral-900">
          <p className="font-bold">みらい議会＠熊谷市</p>
          <p>
            これは政党チームみらいが運営しているものではありません。個人が非公式に運営するサイトです。
            AIインタビュー等のAI機能は提供していません。
          </p>
          <p>最終更新日：2026年12月19日／次回更新予定日：2026年12月26日</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 font-bold">
            <li>
              <Link
                className="text-[#14532d] underline underline-offset-4"
                href="/terms"
              >
                利用規約
              </Link>
            </li>
            <li>
              <Link
                className="text-[#14532d] underline underline-offset-4"
                href="/privacy"
              >
                プライバシーポリシー
              </Link>
            </li>
            <li>
              <Link
                className="text-[#14532d] underline underline-offset-4"
                href="/developers"
              >
                開発者向け・ソースコード
              </Link>
            </li>
            <li>
              <a
                className="text-[#14532d] underline underline-offset-4"
                href={REPO}
                target="_blank"
                rel="noopener noreferrer"
              >
                このサイトのソースコード（GitHub・外部リンク）
              </a>
            </li>
            <li>
              <a
                className="text-[#14532d] underline underline-offset-4"
                href={`${REPO}/issues`}
                target="_blank"
                rel="noopener noreferrer"
              >
                誤りの報告（GitHub Issues・外部リンク）
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
