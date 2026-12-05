import type { LinkItem } from "@/lib/links";
import { formatNumber } from "@/lib/format";

export function StatsTable({ links, counts }: { links: LinkItem[]; counts: Record<string, number> }) {
  const rows = links.map((link) => ({ ...link, clicks: counts[link.id] ?? 0 }));
  const total = rows.reduce((sum, row) => sum + row.clicks, 0);
  return (
    <table className="w-full overflow-hidden rounded-2xl border border-line bg-card text-left">
      <thead>
        <tr className="border-b border-line text-[13px] text-muted">
          <th className="px-4 py-3 font-semibold">링크</th>
          <th className="px-4 py-3 text-right font-semibold">클릭</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id} className="border-b border-line">
            <td className="px-4 py-3">
              {row.title}
              <small className="block text-[13px] text-muted [overflow-wrap:anywhere]">{row.url}</small>
            </td>
            <td className="px-4 py-3 text-right whitespace-nowrap tabular-nums">{formatNumber(row.clicks)}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr className="font-bold">
          <td className="px-4 py-3">합계</td>
          <td className="px-4 py-3 text-right tabular-nums">{formatNumber(total)}</td>
        </tr>
      </tfoot>
    </table>
  );
}
