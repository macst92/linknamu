import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { profile } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: `${profile.name} | 링크나무`, template: "%s | 링크나무" },
  description: profile.bio,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2fbf4" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1a12" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="antialiased">
      <body className="font-sans">
        <main className="mx-auto max-w-[520px] px-4 pt-[clamp(24px,6vw,64px)] pb-10">{children}</main>
      </body>
    </html>
  );
}
