import type { ReactNode } from "react";
import type { LinkItem } from "@/lib/links";
import { LinkIcon } from "./LinkIcon";

// 링크는 /go/<id> 를 거쳐 이동한다. 그 경로가 클릭 수를 올린 뒤 실제 주소로 보낸다.
// prefetch 로 클릭이 잘못 세지지 않도록 next/link 대신 일반 <a> 를 쓴다.
// 웹 주소는 새 탭에서 연다. mailto: 는 메일 앱이 열리므로 새 탭을 열면 빈 탭만 남아서 제외한다.
export function LinkCard({ link, count }: { link: LinkItem; count?: ReactNode }) {
  const newTab = !link.url.startsWith("mailto:");
  return (
    <a
      href={`/go/${link.id}`}
      target={newTab ? "_blank" : undefined}
      rel="noopener noreferrer"
      className="group flex min-h-16 items-center gap-4 rounded-[22px] border border-glass-edge bg-card px-5 py-4 font-semibold shadow-[inset_0_1px_0_rgb(255_255_255/0.5),0_8px_24px_-14px_rgb(120_60_30/0.22)] backdrop-blur-xl backdrop-saturate-150 transition duration-300 ease-out hover:-translate-y-px hover:bg-card-hover hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_14px_30px_-16px_rgb(120_60_30/0.3)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-leaf motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <LinkIcon name={link.icon} className="size-[22px] shrink-0 text-leaf" />
      <span className="flex-1 [overflow-wrap:anywhere]">{link.title}</span>
      {count}
      <span aria-hidden="true" className="text-muted transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none">
        →
      </span>
    </a>
  );
}
