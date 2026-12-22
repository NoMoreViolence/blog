"use client";

import PageHead from "@/components/PageHead";
import NextLink from "next/link";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const message = error instanceof Error ? error.message : String(error);

  return (
    <>
      <PageHead />
      <main className="page-frame pt-14 md:pt-24">
        <h1 className="text-4xl font-extrabold tracking-tight text-balance">
          페이지를 그리다가 멈췄어요
        </h1>
        <p className="mt-5 text-lg leading-prose">
          잠시 뒤 다시 시도하거나 처음으로 돌아가 주세요.
        </p>
        {message && (
          <p className="mt-4 font-code text-sm break-all text-ink-soft">
            {message}
          </p>
        )}
        <div className="mt-8 flex items-center gap-6 font-semibold">
          <button
            type="button"
            onClick={() => retry()}
            className="bg-ink px-5 py-2.5 text-ground transition-opacity duration-150 hover:opacity-80"
          >
            다시 시도
          </button>
          <NextLink
            href="/"
            className="underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ink"
          >
            처음으로
          </NextLink>
        </div>
      </main>
    </>
  );
}
