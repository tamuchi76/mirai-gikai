"use client";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import type { SessionData } from "./data";
import { members } from "./members";
import { EasyBadge, useViewMode, ViewModeToggle } from "./view-mode";

function sourceLabel(url: string) {
  return url.toLowerCase().includes(".pdf")
    ? "（PDF・外部リンク）"
    : "（外部リンク）";
}

export function HomeClient({ sessions }: { sessions: SessionData[] }) {
  const [active, setActive] = useState(sessions.length - 1);
  const [query, setQuery] = useState("");
  const { mode, setMode } = useViewMode();
  const easy = mode === "easy";
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const session = sessions[active];
  const q = query.trim();
  const bills = useMemo(
    () =>
      session.bills.filter(
        (b) =>
          !q ||
          `${b.type}第${b.number}号 ${b.title} ${b.summary ?? ""} ${b.easy ?? ""}`.includes(
            q
          )
      ),
    [session, q]
  );
  const questions = useMemo(
    () =>
      session.questions.filter(
        (x) =>
          !q ||
          `${x.member} ${x.title} ${(x.items ?? []).join(" ")} ${x.easy ?? ""}`.includes(
            q
          )
      ),
    [session, q]
  );

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (index + 1) % sessions.length;
    if (e.key === "ArrowLeft")
      next = (index - 1 + sessions.length) % sessions.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = sessions.length - 1;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <>
      <section
        aria-labelledby="year-heading"
        className="mx-auto max-w-5xl px-4 py-8"
      >
        <h2 id="year-heading" className="text-2xl font-bold text-neutral-900">
          令和8年度の大泉町議会
        </h2>
        <p className="mt-3 leading-8 text-neutral-900">
          令和8年度は、6月定例会（第3回）、9月定例会（第4回）、12月定例会（第5回）が開催されました。
          6月は人事案件と工事請負契約、9月は令和7年度決算認定と請願の採択、12月は補正予算や条例改正などが審議されました。
          次の令和9年3月定例会は開催予定です（資料は開催後に掲載します）。
          各会期の議案は全件掲載し、一般質問は議員1人ごとのカードで表示します。議員や質問への評価・点数付けはしていません。
        </p>
        <ViewModeToggle mode={mode} setMode={setMode} />
        <div className="mt-6">
          <label htmlFor="search" className="font-bold text-neutral-900">
            議案と一般質問を検索
          </label>
          <input
            id="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="例：給食費、決算、佐藤"
            className="mt-2 w-full rounded border-2 border-neutral-700 bg-white px-3 py-2 text-neutral-900 placeholder:text-neutral-700"
          />
          <p aria-live="polite" className="mt-2 text-neutral-900">
            {session.label}：議案等{bills.length}件、一般質問{questions.length}
            人分を表示しています。
          </p>
        </div>
      </section>

      <section
        aria-labelledby="sessions-heading"
        className="mx-auto max-w-5xl px-4 pb-10"
      >
        <h2
          id="sessions-heading"
          className="text-2xl font-bold text-neutral-900"
        >
          会期ごとの議案・審議結果と一般質問
        </h2>
        <div
          role="tablist"
          aria-label="会期"
          className="mt-4 flex flex-wrap gap-2"
        >
          {sessions.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={i === active}
              aria-controls={`panel-${s.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={
                i === active
                  ? "rounded border-2 border-[#1e3a5f] bg-[#1e3a5f] px-4 py-2 font-bold text-white underline underline-offset-4"
                  : "rounded border-2 border-neutral-700 bg-white px-4 py-2 font-bold text-neutral-900"
              }
            >
              {s.label}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`panel-${session.id}`}
          aria-labelledby={`tab-${session.id}`}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: tabpanelはAPG推奨でフォーカス可能にする
          tabIndex={0}
          className="mt-6 rounded border border-neutral-500 bg-white p-4 sm:p-6"
        >
          <h3 className="text-xl font-bold text-neutral-900">
            {session.session.name}
          </h3>
          <p className="mt-1 font-bold text-neutral-900">
            会期：
            {Array.isArray(session.session.dates)
              ? session.session.dates.join("、")
              : session.session.dates}
          </p>
          <p className="mt-3 leading-8 text-neutral-900">
            {session.session.overview}
          </p>

          <h3 className="mt-8 text-xl font-bold text-neutral-900">
            議案・審議結果（全{session.bills.length}件）
          </h3>
          {bills.length === 0 ? (
            <p className="mt-3 text-neutral-900">
              検索に一致する議案はありません。
            </p>
          ) : (
            <ul className="mt-4 space-y-4">
              {bills.map((b) => (
                <li
                  key={b.id}
                  className="rounded border border-neutral-500 p-4"
                >
                  <h4 className="font-bold text-neutral-900">
                    {b.type}第{b.number}号 {b.title}
                  </h4>
                  <p className="mt-2 text-neutral-900">
                    <span className="mr-2 inline-block rounded border-2 border-neutral-800 bg-neutral-100 px-2 py-0.5 font-bold">
                      結果：{b.result || "議決なし"}
                    </span>
                    <span className="inline-block rounded border-2 border-neutral-800 bg-amber-100 px-2 py-0.5 font-bold">
                      賛否：{b.vote || "議決なし"}
                    </span>
                  </p>
                  {easy && b.easy ? (
                    <p className="mt-2 leading-7 text-neutral-900">
                      <EasyBadge />
                      {b.easy}
                    </p>
                  ) : b.summary ? (
                    <p className="mt-2 leading-7 text-neutral-900">
                      {b.summary}
                    </p>
                  ) : null}
                  <p className="mt-3">
                    <Link
                      href={`/bills/${b.id}`}
                      className="font-bold text-[#1e3a5f] underline underline-offset-4"
                    >
                      {b.type}第{b.number}号「{b.title}」のページを開く
                    </Link>
                  </p>
                </li>
              ))}
            </ul>
          )}

          <h3 className="mt-10 text-xl font-bold text-neutral-900">
            一般質問（{session.questions.length}人）
          </h3>
          {questions.length === 0 ? (
            <p className="mt-3 text-neutral-900">
              検索に一致する一般質問はありません。
            </p>
          ) : (
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {questions.map((x) => (
                <li
                  key={`${x.seat}-${x.member}`}
                  className="rounded border border-neutral-500 p-4"
                >
                  <h4 className="font-bold text-neutral-900">
                    議席{x.seat}番 {x.member}議員
                  </h4>
                  <p className="mt-2 font-bold leading-7 text-neutral-900">
                    {x.title}
                  </p>
                  {easy && x.easy ? (
                    <p className="mt-2 leading-7 text-neutral-900">
                      <EasyBadge />
                      {x.easy}
                    </p>
                  ) : (
                    <>
                      {x.items && x.items.length > 0 ? (
                        <ul className="mt-2 list-disc space-y-1 pl-5 leading-7 text-neutral-900">
                          {x.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : null}
                      <p className="mt-3 leading-7 text-neutral-900">
                        <span className="font-bold">答弁要旨：</span>
                        {x.answerSummary || "公式資料に未掲載です。"}
                      </p>
                    </>
                  )}
                  {x.sourceUrls && x.sourceUrls.length > 0 ? (
                    <ul className="mt-3 space-y-1">
                      {x.sourceUrls.map((url) => (
                        <li key={url}>
                          <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-[#1e3a5f] underline underline-offset-4"
                          >
                            {x.member}議員の一般質問の公式資料{sourceLabel(url)}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          )}

          <h3 className="mt-10 text-xl font-bold text-neutral-900">公式資料</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {session.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#1e3a5f] underline underline-offset-4"
                >
                  {s.label}
                  {s.label.includes("外部リンク") ? "" : sourceLabel(s.url)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="members-heading"
        className="mx-auto max-w-5xl px-4 pb-10"
      >
        <h2
          id="members-heading"
          className="text-2xl font-bold text-neutral-900"
        >
          議員名簿
        </h2>
        <p className="mt-3 leading-8 text-neutral-900">
          定数15人、現員14人です。議長は山口 将議員、副議長は澁木 茂議員です。
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {members.map((m) => (
            <li
              key={m.seat}
              className="rounded border border-neutral-500 bg-white p-3 text-neutral-900"
            >
              <span className="font-bold">議席{m.seat}番</span>
              {"、"}
              <span className="font-bold">{m.name}</span>
              {m.role ? `（${m.role}）` : ""}
            </li>
          ))}
        </ul>
        <p className="mt-4">
          <a
            href="https://www.town.oizumi.gunma.jp/g001/040/020/20200715104857.html"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#1e3a5f] underline underline-offset-4"
          >
            大泉町議会公式サイトの議員名簿（外部リンク）
          </a>
        </p>
      </section>

      <section
        aria-labelledby="about-heading"
        className="mx-auto max-w-5xl px-4 pb-12"
      >
        <h2 id="about-heading" className="text-2xl font-bold text-neutral-900">
          このサイトについて
        </h2>
        <p className="mt-3 leading-8 text-neutral-900">
          「みらい議会＠大泉町」は、大泉町議会公式サイトの資料をもとに、個人が非公式に運営するサイトです。
          チームみらいの公式サイトではなく、政党チームみらいが運営しているものではありません。
          AIインタビュー等のAI機能は提供していません。掲載内容は公式資料の要約であり、正確さは公式資料が優先します。
          公式資料に載っていない賛否や問答は推測で書いていません。
        </p>
      </section>
    </>
  );
}
