export type IconName = "github" | "linkedin" | "instagram" | "blog" | "link";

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
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error(`links[${i}].url 은 http 또는 https 여야 합니다`);
    }
  });
  return items;
}

export function findLink(items: LinkItem[], id: string): LinkItem | undefined {
  return items.find((link) => link.id === id);
}
