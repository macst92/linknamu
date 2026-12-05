import type { NextRequest } from "next/server";
import { getClickStore } from "@/lib/clicks";
import { findLink } from "@/lib/links";
import { links } from "@/lib/site";

// 링크 카드가 가리키는 경로: 클릭 수를 1 올리고 실제 주소로 302 리다이렉트한다.
export async function GET(_req: NextRequest, ctx: RouteContext<"/go/[id]">) {
  const { id } = await ctx.params;
  const link = findLink(links, id);
  if (!link) {
    return new Response("링크를 찾을 수 없습니다", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }

  try {
    await getClickStore().increment(link.id);
  } catch (err) {
    // 집계에 실패해도 방문자는 원래 목적지로 보낸다
    console.error("[링크나무] 클릭 수 저장 실패:", err);
  }

  return new Response(null, { status: 302, headers: { Location: link.url, "Cache-Control": "no-store" } });
}
