import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allBillIds, datesText, getBill } from "@/features/kumagaya/data";

export function generateStaticParams() {
  return allBillIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const found = await getBill(id);
  if (!found) return { title: "議案が見つかりません｜みらい議会＠熊谷市" };
  const { bill } = found;
  return {
    title: `${bill.type}第${bill.number}号 ${bill.title}｜みらい議会＠熊谷市`,
    description: bill.summary ?? undefined,
  };
}

export default async function BillPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const found = await getBill(id);
  if (!found) notFound();
  const { session, bill } = found;
  return (
    <article className="mx-auto max-w-4xl px-4 py-8">
      <p>
        <Link
          href="/"
          className="font-bold text-[#14532d] underline underline-offset-4"
        >
          みらい議会＠熊谷市のトップページへ戻る
        </Link>
      </p>
      <h1 className="mt-4 text-2xl font-bold leading-snug text-neutral-900 sm:text-3xl">
        {bill.type}第{bill.number}号 {bill.title}
      </h1>
      <p className="mt-3 font-bold text-neutral-900">
        {session.session.name}（{datesText(session.session.dates)}）
      </p>
      <h2 className="mt-8 text-xl font-bold text-neutral-900">審議結果</h2>
      <p className="mt-3 text-neutral-900">
        <span className="mr-2 inline-block rounded border-2 border-neutral-800 bg-neutral-100 px-2 py-0.5 font-bold">
          結果：{bill.result || "議決なし"}
        </span>
        <span className="inline-block rounded border-2 border-neutral-800 bg-amber-100 px-2 py-0.5 font-bold">
          賛否：{bill.vote || "議決なし"}
        </span>
      </p>
      <h2 className="mt-8 text-xl font-bold text-neutral-900">内容の要約</h2>
      <p className="mt-3 leading-8 text-neutral-900">
        {bill.summary || "公式資料に要約の掲載はありません。"}
      </p>
      <h2 className="mt-8 text-xl font-bold text-neutral-900">
        質疑・討論・答弁の要旨
      </h2>
      <p className="mt-3 leading-8 text-neutral-900">
        {bill.discussion ||
          "公式資料に質疑・討論・答弁の要旨掲載はありません。推測では補っていません。"}
      </p>
      <h2 className="mt-8 text-xl font-bold text-neutral-900">公式出典</h2>
      {bill.sourceUrls && bill.sourceUrls.length > 0 ? (
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {bill.sourceUrls.map((url) => (
            <li key={url}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#14532d] underline underline-offset-4"
              >
                {bill.type}第{bill.number}号「{bill.title}」の公式資料
                {url.toLowerCase().includes(".pdf")
                  ? "（PDF・外部リンク）"
                  : "（外部リンク）"}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-neutral-900">公式出典リンクは未掲載です。</p>
      )}
      <p className="mt-8 leading-8 text-neutral-900">
        このページは個人が非公式に運営する「みらい議会＠熊谷市」の要約です。正確さは公式資料が優先します。
      </p>
    </article>
  );
}
