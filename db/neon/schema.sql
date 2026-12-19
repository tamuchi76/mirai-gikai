-- みらい議会＠大泉町 Neon (Postgres) スキーマ
-- Neonプロジェクトは自治体ごとに分け、リージョンはSingaporeを選ぶ。
-- 接続文字列はVercelの環境変数DATABASE_URLにのみ設定し、コードに書かない。
CREATE TABLE IF NOT EXISTS oizumi_sessions (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL,
  payload JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
