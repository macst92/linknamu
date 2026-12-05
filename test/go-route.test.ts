import { beforeEach, describe, expect, it } from "vitest";
import { GET } from "@/app/go/[id]/route";
import { getClickStore } from "@/lib/clicks";
import { links } from "@/lib/site";

const call = (id: string) =>
  GET(new Request(`http://localhost/go/${id}`) as never, { params: Promise.resolve({ id }) } as never);

describe("/go/[id]", () => {
  beforeEach(() => {
    delete process.env.MONGODB_URI; // 테스트는 메모리 저장소로
    delete (globalThis as { _clickStore?: unknown })._clickStore;
  });

  it("클릭을 세고 실제 주소로 302 리다이렉트한다", async () => {
    const target = links[0];
    for (let i = 0; i < 3; i++) {
      const res = await call(target.id);
      expect(res.status).toBe(302);
      expect(res.headers.get("location")).toBe(target.url);
    }
    expect((await getClickStore().getAll())[target.id]).toBe(3);
  });

  it("없는 링크는 404 이고 세지 않는다", async () => {
    const res = await call("nope");
    expect(res.status).toBe(404);
    expect(await getClickStore().getAll()).toEqual({});
  });

  it("저장에 실패해도 리다이렉트는 한다", async () => {
    (globalThis as { _clickStore?: unknown })._clickStore = {
      increment: async () => {
        throw new Error("DB down");
      },
      getAll: async () => ({}),
    };
    const res = await call(links[0].id);
    expect(res.status).toBe(302);
  });
});
