import DayNumeral from "@/components/DayNumeral";
import { fullDate } from "@/lib/format";
import type { Post } from "@/lib/posts";

/** The large day of a calendar sheet, with its month and weekday underneath. */
export function LeafDate({ post }: { post: Post }) {
  return (
    <time dateTime={post.iso} className="block">
      <span className="sr-only">{fullDate(post)}</span>
      <DayNumeral day={post.day} className="text-leaf-sm lg:text-leaf" />
      <span aria-hidden="true" className="mt-5 block font-semibold md:mt-7">
        {post.year}년 {post.month}월 {post.weekday}
      </span>
    </time>
  );
}

/** The same date at row size, in the month's colour. */
export function RowDate({
  post,
  showYear = false,
}: {
  post: Post;
  /** for lists that cross into another year without a year heading */
  showYear?: boolean;
}) {
  return (
    <time dateTime={post.iso} className="flex items-center gap-2 md:mt-1.5">
      <span className="sr-only">{fullDate(post)}</span>
      <span className="block w-15 text-day text-month">
        <DayNumeral day={post.day} />
      </span>
      <span aria-hidden="true" className="text-sm leading-tight">
        <span className="block font-bold">
          {showYear && `${post.year}년 `}
          {post.month}월
        </span>
        <span className="block text-ink-soft">{post.weekday}</span>
      </span>
    </time>
  );
}
