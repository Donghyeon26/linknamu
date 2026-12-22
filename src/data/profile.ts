export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로 (예: "/profile.jpg"). 비워 두면 이름 첫 글자를 표시합니다. */
  image?: string;
  links: LinkItem[];
};

// TODO: 본인 정보로 바꿔 주세요.
export const profile: Profile = {
  name: "김성현",
  bio: "세계최강 거짓말쟁이",
  links: [
    { id: "instagram", title: "Instagram", url: "https://instagram.com" },
    { id: "github", title: "GitHub", url: "https://github.com" },
    { id: "blog", title: "블로그", url: "https://velog.io" },
    { id: "kakao", title: "Kakao", url: "https://www.kakao.com" },
  ],
};
