import PageHead from "@/components/PageHead";
import NextLink from "next/link";

export default function NotFound() {
  return (
    <>
      <PageHead />
      <main className="page-frame">
        <div className="page-grid gap-y-10 pt-14 md:pt-24">
          <p
            aria-hidden="true"
            className="font-numeral text-leaf-sm font-black tracking-tighter"
          >
            404
          </p>
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-balance">
              찾는 페이지가 없어요
            </h1>
            <p className="mt-5 text-lg leading-prose">
              주소가 바뀌었거나 없는 페이지입니다.
            </p>
            <p className="mt-8 flex gap-6 font-semibold">
              <NextLink
                href="/"
                className="underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ink"
              >
                처음으로
              </NextLink>
              <NextLink
                href="/blog"
                className="underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ink"
              >
                모든 글
              </NextLink>
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
