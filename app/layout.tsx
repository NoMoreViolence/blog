import "./globals.css";

import SiteFooter from "@/components/SiteFooter";
import { getPosts } from "@/lib/posts";
import { THEME_SCRIPT } from "@/lib/theme";
import type { Metadata } from "next";
import localFont from "next/font/local";

const pretendard = localFont({
  src: "../public/_fonts/PretendardVariable.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
});

/* Archivo Condensed Black, digits only: the day numerals. */
const archivo = localFont({
  src: "../public/_fonts/ArchivoCondensed-digits.woff2",
  display: "swap",
  weight: "900",
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: "nomoreviolence — A blog by Jihoon LEE",
  description: "A personal blog by Jihoon LEE",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const posts = await getPosts();

  return (
    <html
      lang="ko"
      className={`${pretendard.variable} ${archivo.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <div className="flex-1">{children}</div>
        <SiteFooter firstYear={posts.at(-1)?.year} lastYear={posts[0]?.year} />
      </body>
    </html>
  );
}
