import "server-only";
import june from "./data/2026-06.json";
import september from "./data/2026-09.json";
import december from "./data/2026-12.json";

export type Bill = {
  id: string;
  type: string;
  number: number;
  title: string;
  result: string;
  vote?: string | null;
  summary?: string | null;
  /** 簡単版：日常用語の短い説明（既存要約・公式資料の範囲内の言い換え） */
  easy?: string | null;
  discussion?: string | null;
  sourceUrls?: string[];
};
export type Question = {
  member: string;
  seat: number;
  date?: string;
  title: string;
  items?: string[];
  answerSummary?: string | null;
  /** 簡単版：日常用語の短い説明（既存要約・公式資料の範囲内の言い換え） */
  easy?: string | null;
  sourceUrls?: string[];
};
export type Source = { label: string; url: string; kind?: string };
export type SessionData = {
  id: string;
  label: string;
  session: { name: string; dates: string | string[]; overview: string };
  bills: Bill[];
  questions: Question[];
  sources: Source[];
};

const bundled: SessionData[] = [
  {
    id: "2026-06",
    label: "6月定例会（第3回）",
    ...(june as object),
  } as SessionData,
  {
    id: "2026-09",
    label: "9月定例会（第4回）",
    ...(september as object),
  } as SessionData,
  {
    id: "2026-12",
    label: "12月定例会（第5回）",
    ...(december as object),
  } as SessionData,
];

export { members } from "./members";

/**
 * DATABASE_URL（Neon / Postgres）が設定されていれば Neon の
 * oizumi_sessions テーブルから読み、無ければ同梱JSONを使う。
 * 接続文字列は環境変数からのみ読み、コードには書かない。
 * Neon の SQL-over-HTTP エンドポイントを使うため追加依存はない。
 */
async function loadFromNeon(): Promise<SessionData[] | null> {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  try {
    const host = new URL(url).host;
    const res = await fetch(`https://${host}/sql`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Neon-Connection-String": url,
      },
      body: JSON.stringify({
        query: "SELECT payload FROM oizumi_sessions ORDER BY sort_order ASC",
        params: [],
      }),
      signal: AbortSignal.timeout(3000),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      rows?: { payload: SessionData }[];
    };
    if (!json.rows || json.rows.length === 0) return null;
    return json.rows.map((r) =>
      typeof r.payload === "string" ? JSON.parse(r.payload) : r.payload
    );
  } catch {
    return null;
  }
}

export async function getSessions(): Promise<SessionData[]> {
  const fromNeon = await loadFromNeon();
  if (!fromNeon) return bundled;
  // Neon側のpayloadに簡単版（easy）が無い場合は同梱JSONから補う
  const easyBills = new Map(
    bundled.flatMap((s) => s.bills.map((b) => [b.id, b.easy] as const))
  );
  const easyQuestions = new Map(
    bundled.flatMap((s) =>
      s.questions.map((q) => [`${s.id}-${q.seat}`, q.easy] as const)
    )
  );
  for (const session of fromNeon) {
    for (const bill of session.bills) bill.easy ??= easyBills.get(bill.id);
    for (const q of session.questions)
      q.easy ??= easyQuestions.get(`${session.id}-${q.seat}`);
  }
  return fromNeon;
}

export async function getBill(id: string) {
  const sessions = await getSessions();
  for (const session of sessions) {
    const bill = session.bills.find((b) => b.id === id);
    if (bill) return { session, bill };
  }
  return null;
}

export function allBillIds(): string[] {
  return bundled.flatMap((s) => s.bills.map((b) => b.id));
}

export function datesText(dates: string | string[]): string {
  return Array.isArray(dates) ? dates.join("、") : dates;
}
