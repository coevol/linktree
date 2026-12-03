export type LinkItem = {
  /** 클릭 수 집계에 쓸 고유 ID */
  id: string;
  title: string;
  url: string;
  description?: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로 (예: "/profile.jpg"). 없으면 이름 첫 글자를 표시 */
  avatarUrl?: string;
  links: LinkItem[];
};

// TODO: 실제 정보와 링크로 바꿔 주세요.
export const profile: Profile = {
  name: "정재훈",
  bio: "긍정적 에너지 넘쳐요 ~",
  links: [
    {
      id: "github",
      title: "GitHub",
      url: "https://github.com/",
      description: "작업 중인 프로젝트",
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      url: "https://www.linkedin.com/",
      description: "경력 · 이력",
    },
    {
      id: "blog",
      title: "Blog",
      url: "https://example.com/",
      description: "개발 · 생각 정리",
    },
  ],
};
