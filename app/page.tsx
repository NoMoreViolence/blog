import { ArrowIcon } from "@/components/Icons";
import PageHead from "@/components/PageHead";
import { LeafDate } from "@/components/PostDate";
import PostRow from "@/components/PostRow";
import { getPosts } from "@/lib/posts";
import type { Metadata } from "next";
import NextLink from "next/link";

export const metadata: Metadata = {
  title: "이지훈의 블로그",
  description: "A personal blog by Jihoon LEE",
};

const EARLIER = 4;

export default async function Home() {
  const posts = await getPosts();
  const newest = posts.at(0);
  const earlier = posts.slice(1, 1 + EARLIER);

  return (
    <>
      <PageHead month={newest?.month}>
        {newest && (
          <section
            aria-label="최신 글"
            className="group relative page-grid gap-y-10 pt-14 pb-14 md:pt-24 md:pb-20"
          >
            <LeafDate post={newest} />
            <div className="flex flex-col justify-between gap-8">
              <div>
                <h2 className="-mt-1 text-4xl font-extrabold tracking-tight text-balance md:text-6xl">
                  <NextLink
                    href={`/blog/${newest.slug}`}
                    className="after:absolute after:inset-0"
                  >
                    {newest.title}
                  </NextLink>
                </h2>
                {newest.spoiler && (
                  <p className="mt-5 text-lg text-pretty md:text-xl">
                    {newest.spoiler}
                  </p>
                )}
              </div>
              <p className="flex flex-wrap items-center gap-x-5 gap-y-2 font-semibold md:-mb-1">
                <span className="bg-on-field px-2.5 py-1 font-bold text-month-field">
                  최신 글
                </span>
                <span>{newest.minutes}분</span>
                <span className="inline-flex items-center gap-2">
                  읽기
                  <ArrowIcon className="size-5 transition-transform duration-200 ease-out group-hover:translate-x-1" />
                </span>
              </p>
            </div>
          </section>
        )}
      </PageHead>

      <main className="page-frame">
        <section className="page-grid items-baseline gap-y-3 pt-14 md:pt-20">
          <p className="font-bold">이지훈</p>
          <div className="text-lg leading-prose">
            <h1 className="font-bold">소프트웨어와 게임을 만듭니다.</h1>
            <p className="mt-2 text-pretty">
              7년 반간 개발자로 일하다 나와서, 지금은 혼자 니치 소프트웨어와
              하이퍼캐주얼 게임을 만들고 있어요.
            </p>
            <p>취미는 러닝입니다.</p>
          </div>
        </section>

        {earlier.length > 0 && (
          <section className="mt-16 md:mt-24">
            <div className="flex items-baseline justify-between gap-6 pb-5">
              <h2 className="text-2xl font-extrabold tracking-tight">
                지난 글
              </h2>
              <NextLink
                href="/blog"
                className="font-semibold underline decoration-rule decoration-2 underline-offset-4 transition-colors duration-150 hover:decoration-ink"
              >
                {posts.length}편 모두 보기
              </NextLink>
            </div>
            <ol className="border-b border-rule">
              {earlier.map((post) => (
                <PostRow
                  key={post.slug}
                  post={post}
                  showYear={post.year !== newest?.year}
                />
              ))}
            </ol>
          </section>
        )}
      </main>
    </>
  );
}
