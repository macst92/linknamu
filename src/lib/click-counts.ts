import { connection } from "next/server";
import { cache } from "react";
import { getClickStore } from "./clicks";

/**
 * 이번 요청의 링크별 클릭 수. 요청마다 새로 읽고, 한 요청 안에서는 React cache 로 한 번만 읽는다.
 * 저장소를 읽지 못하면 null 을 돌려줘서 화면은 클릭 수 없이 그대로 보이게 한다.
 */
export const getClickCounts = cache(async (): Promise<Record<string, number> | null> => {
  await connection();
  try {
    return await getClickStore().getAll();
  } catch (err) {
    console.error("[링크나무] 클릭 수 불러오기 실패:", err);
    return null;
  }
});
