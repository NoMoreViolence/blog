import ThemeToggle from "@/components/ThemeToggle";
import clsx from "clsx";
import NextLink from "next/link";

/**
 * The top of every page: wordmark and menu. Given a month, it becomes that
 * month's colour field and `children` is printed on it.
 */
export default function PageHead({
  month,
  current,
  children,
}: {
  month?: number;
  /** marks the menu item for the page being shown */
  current?: "posts";
  children?: React.ReactNode;
}) {
  return (
    <div
      data-month={month}
      className={clsx(month && "tear-edge bg-month-field text-on-field")}
    >
      <div className="page-frame">
        <header className="flex items-center justify-between gap-6 pt-6 md:pt-8">
          <NextLink
            href="/"
            className="text-xl font-black tracking-tight transition-opacity duration-150 hover:opacity-70"
          >
            NoMoreViolence
          </NextLink>
          <nav aria-label="주요 메뉴" className="flex items-center gap-6">
            <NextLink
              href="/blog"
              aria-current={current === "posts" ? "page" : undefined}
              className="font-semibold underline decoration-transparent decoration-2 underline-offset-8 transition-colors duration-150 hover:decoration-current aria-[current=page]:decoration-current"
            >
              모든 글
            </NextLink>
            <ThemeToggle />
          </nav>
        </header>
        {children}
      </div>
    </div>
  );
}
