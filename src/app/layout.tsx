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
    { media: "(prefers-color-scheme: light)", color: "#fdf8f1" },
    { media: "(prefers-color-scheme: dark)", color: "#1b1512" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="antialiased">
      <body className="font-sans">
        <main className="mx-auto max-w-[460px] px-[clamp(24px,7vw,32px)] pt-[clamp(56px,13vw,96px)] pb-12">{children}</main>
      </body>
    </html>
  );
}
