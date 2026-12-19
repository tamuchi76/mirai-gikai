# みらい議会＠熊谷市

> **みらい議会＠熊谷市**は、個人が非公式に運営するサイトです。チームみらいの公式サイトではありません。
>
> 本リポジトリは、公式リポジトリ [team-mirai/mirai-gikai](https://github.com/team-mirai/mirai-gikai) を Fork し、埼玉県熊谷市議会向けに改変したものです（改変日: 2026-12-19）。ライセンスは元の [AGPL-3.0](./LICENSE) に従います。改変後のソースコードは本リポジトリの [kumagaya ブランチ](https://github.com/tamuchi76/mirai-gikai/tree/kumagaya) で公開しています。
>
> 画像などのバイナリアセットは `web/assets-base64/` に base64 テキストとして保存しており、ビルド前に `web/scripts/decode-assets.mjs` が自動で復元します（`web/package.json` の `prebuild`/`build` と `web/vercel.json` の `buildCommand` に組み込み済み）。

## 元プロジェクトについて（みらい議会）

[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/team-mirai-volunteer/mirai-gikai)
[![codecov](https://codecov.io/gh/team-mirai/mirai-gikai/branch/develop/graph/badge.svg)](https://codecov.io/gh/team-mirai/mirai-gikai)

## セットアップ

```bash
# Supabaseの起動
npx supabase start

# 環境変数の設定（必要に応じて.envの内容を変更してください）
cp .env.example .env

# パッケージインストール
pnpm install

# SupabaseのDB初期化, 開発用シードデータのセットアップ
pnpm db:reset

# サーバー起動
pnpm dev
```

## マイグレーション

```bash
# マイグレーションファイル生成
npx supabase migration new マイグレーション名

# マイグレーション実行 & 型ファイル更新
pnpm db:migrate
```

## Adminユーザーの作成

1. Supabase Studio上で Authentication > Add User からユーザーを作成
2. Supabase Studio上で以下のSQLを実行

```sql
UPDATE auth.users
SET raw_app_meta_data = raw_app_meta_data || '{"roles": ["admin"]}'::jsonb
WHERE email = '<1で作成したユーザーのemail>';
```

> [!NOTE]
> ローカル開発環境では、`pnpm seed`（`pnpm db:reset` からも実行されます）によって `email: admin@example.com, password: admin123456` のAdminユーザーが作成されます。
> このAdminユーザーは `SUPABASE_URL` が localhost を指している場合のみ作成され、ホスト環境（staging・preview ブランチ等）には作成されません。
> メールアドレス・パスワードを変えたい場合は `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` を設定してください。

## Fork して独自サービスを運営する場合

本リポジトリを fork して独自にサービスを運営する場合は、[Fork ガイドライン](./FORK_GUIDELINES.md) を確認してください。本家サービスとの混同防止のため、ロゴ・カラー・サービス名称などの変更が必要です。

