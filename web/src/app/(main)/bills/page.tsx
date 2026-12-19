import Link from "next/link";
import { getSessions } from "@/features/kumagaya/data";

export default async function BillsPage() {
  const sessions = await getSessions();
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-bold text-neutral-900">議案一覧</h1>
      {sessions.map((s) => (
        <section key={s.id} aria-labelledby={`bills-${s.id}`} className="mt-8">
          <h2
            id={`bills-${s.id}`}
            className="text-2xl font-bold text-neutral-900"
          >
            {s.label}（全{s.bills.length}件）
          </h2>
          <ul className="mt-4 space-y-3">
            {s.bills.map((b) => (
              <li
                key={b.id}
                className="rounded border border-neutral-500 bg-white p-4"
              >
                <h3 className="font-bold text-neutral-900">
                  {b.type}第{b.number}号 {b.title}
                </h3>
                <p className="mt-1 text-neutral-900">
                  結果：{b.result || "議決なし"}／賛否：{b.vote || "議決なし"}
                </p>
                <p className="mt-2">
                  <Link
                    href={`/bills/${b.id}`}
                    className="font-bold text-[#14532d] underline underline-offset-4"
                  >
                    {b.type}第{b.number}号「{b.title}」のページを開く
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
