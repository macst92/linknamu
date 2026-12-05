import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { StatsTable } from "@/components/StatsTable";
import { getClickStore } from "@/lib/clicks";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "클릭 통계",
  robots: { index: false, follow: false },
};

// 클릭 수는 요청할 때마다 새로 읽는다 (Cache Components: connection() + Suspense)
async function Stats() {
  await connection();
  const counts = await getClickStore().getAll();
  return <StatsTable links={links} counts={counts} />;
}

export default function StatsPage() {
  return (
    <>
      <Link href="/" className="mb-5 inline-block font-semibold text-leaf">
        ← 링크 페이지로
      </Link>
      <h1 className="mb-5 text-[26px] leading-tight font-bold tracking-tight">링크별 클릭 수</h1>
      <Suspense fallback={<p className="text-muted">불러오는 중…</p>}>
        <Stats />
      </Suspense>
    </>
  );
}
