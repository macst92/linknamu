import type { LinkItem, Profile } from "@/lib/links";

// 프로필과 링크 목록. 링크를 추가·수정하려면 이 파일만 고치면 된다.
// id 는 클릭 수를 저장하는 키라서, 한 번 정한 뒤 바꾸면 그 링크의 기존 집계와 끊긴다.
export const profile: Profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  // public/ 아래 이미지 경로 (예: "/avatar.jpg") 또는 http(s) 주소. 비워 두면 이름 첫 글자로 표시한다.
  // 화면에 최대 260px 로 보이므로 고해상도 화면을 위해 2배 크기(520x520)를 쓴다.
  avatar: "https://placehold.co/520x520/orange/white",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/claudecode-gilbut", icon: "github" },
  { id: "linkedin", title: "LinkedIn", url: "https://linkedin.com/in/claudecode-gilbut", icon: "linkedin" },
  { id: "blog", title: "기술 블로그", url: "https://example.com/blog", icon: "blog" },
];
