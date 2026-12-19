import Image from "next/image";
import { getSessions } from "@/features/oizumi/data";
import { HomeClient } from "@/features/oizumi/home-client";

export default async function Home() {
  const sessions = await getSessions();
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pt-8">
        <h1 className="text-3xl font-bold text-neutral-900 sm:text-4xl">
          みらい議会＠大泉町
        </h1>
        <p className="mt-3 text-lg leading-8 text-neutral-900">
          大泉町議会の議案と一般質問を、公式資料をもとに会期ごとにまとめています。
          個人が非公式に運営するサイトで、チームみらいの公式サイトではありません。
        </p>
        <figure className="mt-6">
          <Image
            src="/img/hero-oizumi.webp"
            alt=""
            width={2288}
            height={1088}
            priority
            className="h-auto w-full rounded border border-neutral-500"
          />
          <figcaption className="mt-2 text-neutral-900">
            利根川と桜並木、商店街のある大泉町の風景を描いたイラストです。AIが生成した画像です。
          </figcaption>
        </figure>
      </section>
      <HomeClient sessions={sessions} />
    </>
  );
}
