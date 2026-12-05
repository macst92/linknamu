export type IconName = "github" | "linkedin" | "instagram" | "blog" | "email" | "link";

export interface Profile {
  name: string;
  bio: string;
  avatar: string;
}

export interface LinkItem {
  id: string;
  title: string;
  url: string;
  icon?: IconName;
}

const ID_PATTERN = /^[a-z0-9-]+$/;
// mailto: 는 이메일 링크용. /go/[id] 가 302 로 보내면 브라우저가 메일 앱을 연다.
const ALLOWED_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);

/** 링크 목록이 올바른지 검사한다. 잘못된 항목이 있으면 무엇이 문제인지 담아 throw 한다. */
export function validateLinks(items: LinkItem[]): LinkItem[] {
  const seen = new Set<string>();
  items.forEach((link, i) => {
    if (!ID_PATTERN.test(link.id)) {
      throw new Error(`links[${i}].id "${link.id}" 는 영문 소문자·숫자·하이픈만 쓸 수 있습니다`);
    }
    if (seen.has(link.id)) throw new Error(`링크 id "${link.id}" 가 중복됩니다`);
    seen.add(link.id);

    let url: URL;
    try {
      url = new URL(link.url);
    } catch {
      throw new Error(`links[${i}].url 이 올바른 주소가 아닙니다`);
    }
    if (!ALLOWED_PROTOCOLS.has(url.protocol)) {
      throw new Error(`links[${i}].url 은 http, https 또는 mailto 여야 합니다`);
    }
  });
  return items;
}

export function findLink(items: LinkItem[], id: string): LinkItem | undefined {
  return items.find((link) => link.id === id);
}
