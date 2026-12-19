"use client";
import { useEffect, useState } from "react";

export type ViewMode = "detail" | "easy";
const STORAGE_KEY = "oizumi-view-mode";

/**
 * 詳細版／簡単版の切り替え。選択はlocalStorageに保存し、
 * ページ遷移後も維持する。初期表示は詳細版で、保存値があれば
 * マウント後に反映する（SSRの表示と食い違って壊れないように）。
 */
export function useViewMode() {
  const [mode, setModeState] = useState<ViewMode>("detail");
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "easy" || saved === "detail") setModeState(saved);
    } catch {
      // localStorageが使えない環境では詳細版のまま
    }
  }, []);
  const setMode = (next: ViewMode) => {
    setModeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // 保存できなくても表示切り替え自体は行う
    }
  };
  return { mode, setMode };
}

export function ViewModeToggle({
  mode,
  setMode,
}: {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
}) {
  const options: { value: ViewMode; label: string; note: string }[] = [
    { value: "detail", label: "詳細版", note: "公式資料にもとづく要約" },
    { value: "easy", label: "簡単版", note: "日常用語で短く説明" },
  ];
  return (
    <div className="mt-6">
      <div
        role="group"
        aria-label="表示の切り替え（詳細版と簡単版）"
        className="flex flex-wrap gap-2"
      >
        {options.map((o) => {
          const selected = mode === o.value;
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={selected}
              onClick={() => setMode(o.value)}
              className={
                selected
                  ? "rounded border-2 border-[#1e3a5f] bg-[#1e3a5f] px-4 py-2 font-bold text-white underline underline-offset-4"
                  : "rounded border-2 border-neutral-700 bg-white px-4 py-2 font-bold text-neutral-900"
              }
            >
              {o.label}
              {selected ? "（選択中）" : ""}
              <span className="ml-2 font-normal">：{o.note}</span>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-2 text-neutral-900">
        {mode === "easy"
          ? "簡単版で表示しています。議案と一般質問を、日常用語で短く説明します。"
          : "詳細版で表示しています。公式資料にもとづく要約を表示します。"}
      </p>
    </div>
  );
}

export function EasyBadge() {
  return (
    <span className="mr-2 inline-block rounded border-2 border-neutral-800 bg-green-100 px-2 py-0.5 font-bold text-neutral-900">
      簡単版の説明
    </span>
  );
}
