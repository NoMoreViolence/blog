import "./markdown.css";

import DayNumeral from "@/components/DayNumeral";
import Link from "@/components/Link";
import PageHead from "@/components/PageHead";
import { LeafDate } from "@/components/PostDate";
import PostRow from "@/components/PostRow";
import { getPost, getPostSlugs } from "@/lib/posts";
import { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import rehypePrettyCode from "rehype-pretty-code";
import remarkSmartpants from "remark-smartypants";

/** Decorative: the day again, filling up as the page is read. */
function DayProgress({ day }: { day: number }) {
  return (
    <div className="day-progress relative mt-8 w-fit text-day">
      <DayNumeral day={day} className="text-month-faint" />
      <div className="absolute inset-0 day-progress-fill text-month">
        <DayNumeral day={day} />
      </div>
    </div>
  );
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const found = await getPost(slug);
  if (!found) {
    notFound();
  }
  const { post, content, newer, older } = found;

  return (
    <>
      <PageHead month={post.month}>
        <div className="page-grid gap-y-10 pt-14 pb-14 md:pt-24 md:pb-20">
          <LeafDate post={post} />
          <div>
            <h1 className="-mt-1 text-4xl font-extrabold tracking-tight text-balance md:text-6xl">
              {post.title}
            </h1>
            {post.spoiler && (
              <p className="mt-5 text-lg text-pretty md:text-xl">
                {post.spoiler}
              </p>
            )}
          </div>
        </div>
      </PageHead>

      <main data-month={post.month} className="page-frame">
        <div className="page-grid gap-y-8 pt-12 md:pt-20">
          <aside className="text-sm md:sticky md:top-12 md:self-start">
            <ul className="flex flex-wrap gap-x-4 gap-y-2 md:flex-col md:pt-1.5">
              <li className="text-ink-soft">{post.minutes}분</li>
              {post.tags.map((tag) => (
                <li key={tag}>
                  <NextLink
                    href={`/blog?tag=${encodeURIComponent(tag)}`}
                    className="font-semibold decoration-month decoration-2 underline-offset-4 hover:underline"
                  >
                    {tag}
                  </NextLink>
                </li>
              ))}
            </ul>
            <DayProgress day={post.day} />
          </aside>

          <article className="markdown">
            <MDXRemote
              source={content}
              components={{
                a: Link,
              }}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkSmartpants],
                  rehypePlugins: [
                    [
                      rehypePrettyCode,
                      {
                        theme: { light: "github-light", dark: "github-dark" },
                        keepBackground: false,
                      },
                    ],
                  ],
                },
              }}
            />
          </article>
        </div>

        <nav aria-label="이어지는 글" className="mt-20 md:mt-28">
          <ol className="border-b border-rule">
            {newer && (
              <PostRow
                post={newer}
                note="다음 글"
                showYear={newer.year !== post.year}
              />
            )}
            {older && (
              <PostRow
                post={older}
                note="이전 글"
                showYear={older.year !== post.year}
              />
            )}
          </ol>
        </nav>
      </main>
    </>
  );
}

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const found = await getPost(slug);
  if (!found) {
    return {};
  }
  return {
    title: found.post.title + " — Jihoon Lee",
    description: found.post.spoiler,
    alternates: { types: {} },
  };
}
