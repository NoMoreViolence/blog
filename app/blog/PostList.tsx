import PostRow from "@/components/PostRow";
import type { Post } from "@/lib/posts";
import clsx from "clsx";
import NextLink from "next/link";

export interface TagCount {
  tag: string;
  count: number;
}

function byYear(posts: Post[]) {
  const years = new Map<number, Post[]>();
  posts.forEach((post) => {
    years.set(post.year, [...(years.get(post.year) ?? []), post]);
  });
  return [...years];
}

function TagFilter({
  tags,
  total,
  selected,
}: {
  tags: TagCount[];
  total: number;
  selected: string | null;
}) {
  const options: { tag: string | null; label: string; count: number }[] = [
    { tag: null, label: "전체", count: total },
    ...tags.map(({ tag, count }) => ({ tag, label: tag, count })),
  ];

  return (
    <nav aria-label="태그로 거르기">
      <ul className="flex flex-wrap gap-2">
        {options.map((option) => {
          const current = option.tag === selected;
          return (
            <li key={option.label}>
              <NextLink
                href={
                  option.tag
                    ? `/blog?tag=${encodeURIComponent(option.tag)}`
                    : "/blog"
                }
                scroll={false}
                aria-current={current ? "true" : undefined}
                className={clsx(
                  "flex items-baseline gap-1.5 px-3.5 py-2 text-sm font-semibold transition-colors duration-150",
                  current ? "bg-ink text-ground" : "bg-tint hover:bg-rule",
                )}
              >
                {option.label}
                <span className="font-normal tabular-nums">{option.count}</span>
              </NextLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Newest first, all the way down: years, then posts inside a year. */
export default function PostList({
  posts,
  tags,
  selected,
}: {
  posts: Post[];
  tags: TagCount[];
  selected: string | null;
}) {
  const visible = selected
    ? posts.filter((post) => post.tags.includes(selected))
    : posts;

  return (
    <>
      <TagFilter tags={tags} total={posts.length} selected={selected} />

      {visible.length === 0 && (
        <p className="mt-16 text-lg">
          이 태그로 쓴 글이 없어요.{" "}
          <NextLink
            href="/blog"
            className="font-semibold underline underline-offset-4"
          >
            모든 글 보기
          </NextLink>
        </p>
      )}

      {byYear(visible).map(([year, group]) => (
        <section key={year} className="mt-14 md:mt-20">
          <h2 className="pb-5 text-2xl font-extrabold tracking-tight">
            {year}년
          </h2>
          <ol className="border-b border-rule">
            {group.map((post) => (
              <PostRow key={post.slug} post={post} newest={post === posts[0]} />
            ))}
          </ol>
        </section>
      ))}
    </>
  );
}
