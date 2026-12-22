"use client";

import PostList from "@/app/blog/PostList";
import { useSearchParams } from "next/navigation";

export default function FilteredPostList(
  props: Omit<React.ComponentProps<typeof PostList>, "selected">,
) {
  return <PostList {...props} selected={useSearchParams().get("tag")} />;
}
