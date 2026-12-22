import FilteredPostList from "@/app/blog/FilteredPostList";
import PostList, { type TagCount } from "@/app/blog/PostList";
import PageHead from "@/components/PageHead";
import { getPosts } from "@/lib/posts";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "모든 글 — NoMoreViolence",
  description: "이지훈이 날짜 순으로 쌓아 온 기록",
};

export default async function BlogPage() {
  const posts = await getPosts();

  const counts = new Map<string, number>();
  posts.forEach((post) =>
    post.tags.forEach((tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1)),
  );
  const tags: TagCount[] = [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "ko"));

  return (
    <>
      <PageHead current="posts" />
      <main className="page-frame pt-14 md:pt-20">
        <h1 className="pb-8 text-4xl font-extrabold tracking-tight md:text-5xl">
          모든 글
        </h1>
        {/* The full list is in the HTML; the tag in the URL is applied on the client. */}
        <Suspense
          fallback={<PostList posts={posts} tags={tags} selected={null} />}
        >
          <FilteredPostList posts={posts} tags={tags} />
        </Suspense>
      </main>
    </>
  );
}
