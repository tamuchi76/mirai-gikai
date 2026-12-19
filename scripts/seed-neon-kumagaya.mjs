// DATABASE_URL（Neon）へ同梱JSONを投入する。
// 使い方: DATABASE_URL=... node scripts/seed-neon-kumagaya.mjs
// 接続文字列をコードやログに書かないこと。
import { readFile } from "node:fs/promises";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL が設定されていません");
  process.exit(1);
}
const host = new URL(url).host;
async function sql(query, params = []) {
  const res = await fetch(`https://${host}/sql`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Neon-Connection-String": url,
    },
    body: JSON.stringify({ query, params }),
  });
  if (!res.ok) throw new Error(`Neon SQL failed: ${res.status}`);
  return res.json();
}

await sql(
  "CREATE TABLE IF NOT EXISTS kumagaya_sessions (id TEXT PRIMARY KEY, sort_order INTEGER NOT NULL, payload JSONB NOT NULL, updated_at TIMESTAMPTZ NOT NULL DEFAULT now())",
);
const sessions = [
  ["2026-06", "6月定例会（第2回）"],
  ["2026-09", "9月定例会（第3回）"],
  ["2026-12", "12月定例会（第4回）"],
];
for (const [i, [id, label]] of sessions.entries()) {
  const raw = await readFile(
    new URL(`../web/src/features/kumagaya/data/${id}.json`, import.meta.url),
    "utf8",
  );
  const payload = { id, label, ...JSON.parse(raw) };
  await sql(
    "INSERT INTO kumagaya_sessions (id, sort_order, payload) VALUES ($1,$2,$3::jsonb) ON CONFLICT (id) DO UPDATE SET sort_order=EXCLUDED.sort_order, payload=EXCLUDED.payload, updated_at=now()",
    [id, i, JSON.stringify(payload)],
  );
  console.log(`seeded ${id}`);
}
