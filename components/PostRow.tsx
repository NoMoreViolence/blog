import { RowDate } from "@/components/PostDate";
import type { Post } from "@/lib/posts";
import NextLink from "next/link";

/** One post in a list. The whole row is the way in. */
export default function PostRow({
  post,
  newest = false,
  note,
  showYear,
}: {
  post: Post;
  /** the only row that gets a solid mark */
  newest?: boolean;
  /** where this row sits relative to the page: "이전 글", "다음 글" */
  note?: string;
  showYear?: boolean;
}) {
  return (
    <li data-month={post.month} className="border-t border-rule">
      <NextLink
        href={`/blog/${post.slug}`}
        className="group page-grid -mx-4 items-start gap-y-4 px-4 py-6 transition-colors duration-150 hover:bg-tint md:py-7"
      >
        <RowDate post={post} showYear={showYear} />
        <span className="block">
          <strong className="block text-2xl font-bold tracking-tight text-balance decoration-month decoration-2 underline-offset-6 group-hover:underline">
            {post.title}
          </strong>
          {post.spoiler && (
            <span className="mt-2 block text-ink-soft text-pretty">
              {post.spoiler}
            </span>
          )}
          <span className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-ink-soft">
            {newest && (
              <span className="bg-month px-2 py-0.5 font-bold text-ground">
                최신 글
              </span>
            )}
            {note && <span className="font-bold text-month">{note}</span>}
            <span>{post.minutes}분</span>
            <span>{post.tags.join(", ")}</span>
          </span>
        </span>
      </NextLink>
    </li>
  );
}
