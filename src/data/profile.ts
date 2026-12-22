export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로(예: "/profile.jpg") 또는 외부 이미지 URL. 비워 두면 이름 첫 글자를 표시합니다. */
  image?: string;
  links: LinkItem[];
};

// TODO: 본인 정보로 바꿔 주세요.
export const profile: Profile = {
  name: "박민영",
  bio: "지각 대장 | 비트코인 전문가",
  image: "/profile.jpg",
  links: [
    { id: "instagram", title: "Instagram", url: "https://instagram.com" },
    { id: "github", title: "GitHub", url: "https://github.com" },
    { id: "blog", title: "블로그", url: "https://velog.io" },
    { id: "kakao", title: "Kakao", url: "https://www.kakao.com" },
  ],
};
