"use client";
import type { Bill } from "./data";
import { EasyBadge, useViewMode, ViewModeToggle } from "./view-mode";

/**
 * 議案個別ページの説明部分。詳細版／簡単版を切り替える。
 * 議案名・審議結果・公式出典はページ側で両版共通に表示する。
 */
export function BillDetailClient({ bill }: { bill: Bill }) {
  const { mode, setMode } = useViewMode();
  const easy = mode === "easy" && Boolean(bill.easy);
  return (
    <>
      <ViewModeToggle mode={mode} setMode={setMode} />
      <h2 className="mt-8 text-xl font-bold text-neutral-900">
        {easy ? "やさしい説明（簡単版）" : "内容の要約"}
      </h2>
      <p className="mt-3 leading-8 text-neutral-900">
        {easy ? (
          <>
            <EasyBadge />
            {bill.easy}
          </>
        ) : (
          bill.summary || "公式資料に要約の掲載はありません。"
        )}
      </p>
      {easy ? (
        <p className="mt-3 leading-8 text-neutral-900">
          質疑・討論・答弁の要旨は、詳細版に切り替えると読めます。
        </p>
      ) : (
        <>
          <h2 className="mt-8 text-xl font-bold text-neutral-900">
            質疑・討論・答弁の要旨
          </h2>
          <p className="mt-3 leading-8 text-neutral-900">
            {bill.discussion ||
              "公式資料に質疑・討論・答弁の要旨掲載はありません。推測では補っていません。"}
          </p>
        </>
      )}
    </>
  );
}
