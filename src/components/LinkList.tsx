import { Suspense } from "react";
import type { LinkItem } from "@/lib/links";
import { ClickCount, ClickCountPlaceholder } from "./ClickCount";
import { LinkCard } from "./LinkCard";

export function LinkList({ links }: { links: LinkItem[] }) {
  if (links.length === 0) {
    return <p className="py-6 text-center text-muted">아직 등록된 링크가 없습니다.</p>;
  }
  // 카드는 미리 렌더링된 정적 HTML 로 바로 보이고, 클릭 수만 요청 때 채워진다.
  return (
    <ul className="grid gap-3">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={
              <Suspense fallback={<ClickCountPlaceholder />}>
                <ClickCount id={link.id} />
              </Suspense>
            }
          />
        </li>
      ))}
    </ul>
  );
}
