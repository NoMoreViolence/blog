import type { Post } from "@/lib/posts";

/** "2026년 12월 23일 수요일", the date as it is read aloud. */
export function fullDate(post: Post) {
  return `${post.year}년 ${post.month}월 ${post.day}일 ${post.weekday}`;
}
