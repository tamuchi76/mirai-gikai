import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-bold text-neutral-900">
        プライバシーポリシー
      </h1>
      <p className="mt-3 leading-8 text-neutral-900">
        「みらい議会＠大泉町」は、大泉町議会公式サイトの資料をもとに、個人が非公式に運営するサイトです。
        チームみらいの公式サイトではなく、政党チームみらいが運営しているものではありません。
        AIインタビュー等のAI機能は提供していません。
      </p>
      <h2 className="mt-8 text-xl font-bold text-neutral-900">
        個人情報の収集について
      </h2>
      <p className="mt-3 leading-8 text-neutral-900">
        本サイトは閲覧者の個人情報を収集しません。会員登録、AIインタビュー、チャット機能はありません。
        検索欄の入力は閲覧中の画面内での絞り込みにのみ使われ、サーバーへ送信されません。
      </p>
      <h2 className="mt-8 text-xl font-bold text-neutral-900">
        外部リンクについて
      </h2>
      <p className="mt-3 leading-8 text-neutral-900">
        公式資料やGitHubなど外部サイトへのリンク先での個人情報の取扱いは、各サイトの定めによります。
      </p>
      <h2 className="mt-8 text-xl font-bold text-neutral-900">お問い合わせ</h2>
      <p className="mt-3 leading-8 text-neutral-900">
        <a
          className="font-bold text-[#1e3a5f] underline underline-offset-4"
          href="https://github.com/tamuchi76/mirai-gikai/issues"
          target="_blank"
          rel="noopener noreferrer"
        >
          お問い合わせ・誤りの報告（GitHub Issues・外部リンク）
        </a>
      </p>
      <p className="mt-6 text-neutral-900">
        <Link
          className="font-bold text-[#1e3a5f] underline underline-offset-4"
          href="/terms"
        >
          利用規約を見る
        </Link>
      </p>
      <p className="mt-6 text-neutral-900">最終更新日：2026年12月19日</p>
    </div>
  );
}
