import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-bold text-neutral-900">利用規約</h1>
      <p className="mt-3 leading-8 text-neutral-900">
        「みらい議会＠熊谷市」は、熊谷市議会公式サイトの資料をもとに、個人が非公式に運営するサイトです。
        チームみらいの公式サイトではなく、政党チームみらいが運営しているものではありません。
        AIインタビュー等のAI機能は提供していません。
      </p>
      <h2 className="mt-8 text-xl font-bold text-neutral-900">
        掲載内容について
      </h2>
      <p className="mt-3 leading-8 text-neutral-900">
        掲載内容は熊谷市議会公式資料の要約であり、正確さは公式資料が優先します。
        公式資料に載っていない賛否や問答は推測で掲載しません。内容の誤りを見つけた場合は、
        下記のGitHub Issuesからご報告ください。
      </p>
      <h2 className="mt-8 text-xl font-bold text-neutral-900">免責</h2>
      <p className="mt-3 leading-8 text-neutral-900">
        本サイトの利用により生じた損害について、運営者は責任を負いません。
        議案の正式な内容は、必ず熊谷市議会公式サイトの資料をご確認ください。
      </p>
      <h2 className="mt-8 text-xl font-bold text-neutral-900">
        お問い合わせ・誤りの報告
      </h2>
      <p className="mt-3 leading-8 text-neutral-900">
        <a
          className="font-bold text-[#14532d] underline underline-offset-4"
          href="https://github.com/tamuchi76/mirai-gikai/issues"
          target="_blank"
          rel="noopener noreferrer"
        >
          誤りの報告（GitHub Issues・外部リンク）
        </a>
      </p>
      <p className="mt-6 text-neutral-900">
        <Link
          className="font-bold text-[#14532d] underline underline-offset-4"
          href="/privacy"
        >
          プライバシーポリシーを見る
        </Link>
      </p>
      <p className="mt-6 text-neutral-900">最終更新日：2026年12月19日</p>
    </div>
  );
}
