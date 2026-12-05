import { describe, expect, it } from "vitest";
import { findLink, validateLinks, type LinkItem } from "@/lib/links";
import { links } from "@/config/site";

describe("validateLinks", () => {
  it("현재 설정의 링크는 모두 통과한다", () => {
    expect(() => validateLinks(links)).not.toThrow();
  });

  it("http/https/mailto 가 아닌 주소를 거부한다", () => {
    const bad: LinkItem[] = [{ id: "x", title: "x", url: "javascript:alert(1)" }];
    expect(() => validateLinks(bad)).toThrow(/http, https 또는 mailto/);
  });

  it("mailto 주소를 허용한다", () => {
    expect(() => validateLinks([{ id: "mail", title: "메일", url: "mailto:a@example.com" }])).not.toThrow();
  });

  it("id 규칙과 중복을 검사한다", () => {
    expect(() => validateLinks([{ id: "Bad Id", title: "x", url: "https://a.com" }])).toThrow(/영문 소문자/);
    expect(() =>
      validateLinks([
        { id: "a", title: "a", url: "https://a.com" },
        { id: "a", title: "b", url: "https://b.com" },
      ]),
    ).toThrow(/중복/);
  });

  it("findLink 는 id 로 링크를 찾는다", () => {
    expect(findLink(links, "github")?.title).toBe("GitHub");
    expect(findLink(links, "nope")).toBeUndefined();
  });
});
