const numberFormat = new Intl.NumberFormat("ko-KR");

export const formatNumber = (n: number) => numberFormat.format(n);

/** 링크 카드에 붙는 클릭 수 표시. 예: 0 → "0회", 1234 → "1,234회" */
export const formatClicks = (n: number) => `${formatNumber(n)}회`;
