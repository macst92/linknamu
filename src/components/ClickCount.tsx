import { getClickCounts } from "@/lib/click-counts";
import { formatClicks } from "@/lib/format";

const badge = "shrink-0 rounded-full bg-leaf/10 px-2.5 py-0.5 text-[13px] font-medium whitespace-nowrap tabular-nums text-muted";

/** 링크 하나의 클릭 수 배지. 클릭 수를 요청 때 읽으므로 반드시 <Suspense> 안에 둔다. */
export async function ClickCount({ id }: { id: string }) {
  const counts = await getClickCounts();
  if (!counts) return null;
  const n = counts[id] ?? 0;
  return (
    <span className={badge} aria-label={`클릭 ${formatClicks(n)}`}>
      {formatClicks(n)}
    </span>
  );
}

/** 클릭 수를 읽는 동안 자리를 잡아 두는 빈 배지 (레이아웃이 밀리지 않게). */
export function ClickCountPlaceholder() {
  return <span className={`${badge} min-w-11 text-transparent`} aria-hidden="true">0회</span>;
}
