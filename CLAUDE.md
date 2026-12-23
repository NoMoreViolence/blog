# nomoreviolence-blog

Jihoon LEE's personal blog. Built with Next.js 16 App Router.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 7 (strict mode)
- **Styling**: Tailwind CSS 4
- **Package Manager**: pnpm (10.34.9)
- **Fonts**: Pretendard (all text), Archivo Condensed Black digits-only subset (day numerals)

## Project Structure

```text
app/                      # Next.js App Router pages
├── layout.tsx            # Root layout: fonts, theme script, footer
├── globals.css           # @theme tokens, month colours, dark variant, page grid
├── page.tsx              # Home (newest post, intro, earlier posts)
├── not-found.tsx         # 404
├── error.tsx             # Error boundary
└── blog/
    ├── page.tsx          # All posts
    ├── PostList.tsx      # Tag filter + posts by year, newest first
    ├── FilteredPostList.tsx  # Client: reads ?tag=
    └── [slug]/           # Individual post
        ├── page.tsx
        └── markdown.css  # Reading column styles

components/               # Shared components
├── PageHead.tsx          # Header; becomes the month's colour field on home and posts
├── PostDate.tsx, DayNumeral.tsx, PostRow.tsx
├── ThemeToggle.tsx, Icons.tsx
└── SiteFooter.tsx, Link.tsx

lib/
├── posts.ts              # Post loading, newest first
├── theme.ts              # Light/dark choice: storage key + pre-paint script
└── format.ts             # Date formatting

public/                   # Static files and blog posts (MDX)
├── _fonts/               # Local font files (+ OFL license for Archivo)
└── [slug]/index.mdx      # Each blog post (folders without index.mdx are ignored)
```

## Commands

```bash
pnpm dev        # Run development server
pnpm build      # Production build
pnpm start      # Run production server
pnpm lint       # oxlint check
pnpm ts-check   # TypeScript type check
```

## Code Style

- Lint: oxlint (`.oxlintrc.json`) — correctness + react/hooks, nextjs, jsx-a11y, import 플러그인. ESLint는 쓰지 않는다 (typescript-eslint가 TS 7 미지원)
- Prettier: semicolons, double quotes, trailing commas

## Styling (Tailwind CSS 4)

Use theme tokens defined in `@theme` block (`app/globals.css`). Do not use arbitrary values like `text-[13px]` or `bg-[--var]`.

When you need a new value, add it to `@theme` first, then use the token. See `app/globals.css` for existing tokens and [Tailwind CSS v4 docs](https://tailwindcss.com/docs/theme) for token naming conventions

## Commit Messages

- Always check previous commit format with `git log --oneline -5` before suggesting commit messages

## Commit Separation

- Separate config/documentation changes from code changes into different commits
- Split commits by feature to make reviews easier
- Do not commit local development config files (e.g., `__ENABLE_LOCAL_API_DEV__`), but do not `git checkout` to revert them either — the user may be in local development

## Workflow

- Verify code changes yourself: run `pnpm build`, `pnpm lint`, `pnpm ts-check`, and check the page in a browser. Reuse the dev server the user already runs; otherwise start one on a free port and stop only the one you started

## Writing Blog Posts

Blog posts are MDX files at `public/[slug]/index.mdx`.
Include title, date, spoiler, tags in frontmatter.

## Path Aliases

- `@/*` → Project root (`./`)

## Session Management

Check if `.claude/sessions/.current-session` exists at conversation start.

When session is active:

- Automatically record progress after completing work
- Update goal status (`[ ]` → `[~]` → `[x]`)
- Record issues in Notes section
- Update naturally without notifying user each time

Session skills: `/session-start`, `/session-end`, `/session-current`, `/session-list`, `/session-help`
