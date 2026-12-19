export default function DevelopersPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-bold text-neutral-900">開発者向け</h1>
      <p className="mt-3 leading-8 text-neutral-900">
        「みらい議会＠熊谷市」は、AGPL-3.0で公開されている「みらい議会」をforkし、
        個人が非公式に運営するサイトです。チームみらいの公式サイトではありません。
        AIインタビュー等のAI機能は提供していません。
      </p>
      <h2 className="mt-8 text-xl font-bold text-neutral-900">ソースコード</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        <li>
          <a
            className="font-bold text-[#14532d] underline underline-offset-4"
            href="https://github.com/tamuchi76/mirai-gikai/tree/kumagaya"
            target="_blank"
            rel="noopener noreferrer"
          >
            このサイト（fork版）のソースコード（GitHub・外部リンク）
          </a>
        </li>
        <li>
          <a
            className="font-bold text-[#14532d] underline underline-offset-4"
            href="https://github.com/tamuchi76/mirai-gikai/issues"
            target="_blank"
            rel="noopener noreferrer"
          >
            誤りの報告（GitHub Issues・外部リンク）
          </a>
        </li>
      </ul>
      <h2 className="mt-8 text-xl font-bold text-neutral-900">データベース</h2>
      <p className="mt-3 leading-8 text-neutral-900">
        データベースにはNeon（Postgres）を使い、接続文字列はVercelの環境変数DATABASE_URLにのみ設定します。
        未設定の場合は同梱JSONで動作します。スキーマはリポジトリ内のdb/neon/schema.sql、
        投入スクリプトはscripts/seed-neon-kumagaya.mjsです。
      </p>
    </div>
  );
}
