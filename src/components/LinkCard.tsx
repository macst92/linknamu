import type { ReactNode } from "react";
import type { LinkItem } from "@/lib/links";
import { LinkIcon } from "./LinkIcon";

// 링크는 /go/<id> 를 거쳐 이동한다. 그 경로가 클릭 수를 올린 뒤 실제 주소로 보낸다.
// prefetch 로 클릭이 잘못 세지지 않도록 next/link 대신 일반 <a> 를 쓴다.
export function LinkCard({ link, count }: { link: LinkItem; count?: ReactNode }) {
  return (
    <a
      href={`/go/${link.id}`}
      rel="noopener"
      className="group flex min-h-15 items-center gap-3.5 rounded-2xl border border-line bg-card px-[18px] py-3.5 font-semibold transition duration-250 ease-out hover:-translate-y-0.5 hover:border-leaf hover:shadow-[0_12px_28px_-14px_rgb(21_128_61/0.5)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-leaf motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <LinkIcon name={link.icon} className="size-[22px] shrink-0 text-leaf" />
      <span className="flex-1 [overflow-wrap:anywhere]">{link.title}</span>
      {count}
      <span aria-hidden="true" className="text-muted transition-transform group-hover:translate-x-[3px] motion-reduce:transition-none">
        →
      </span>
    </a>
  );
}
