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
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심 많아요",
  avatarUrl: "/profile.jpg",
  links: [
    {
      id: "github",
      title: "📁 깃허브",
      url: "https://github.com/coevol",
    },
    {
      id: "blog",
      title: "✍️ 블로그",
      url: "https://coevol.tistory.com",
    },
    {
      id: "email",
      title: "📩 이메일",
      // mailto: 를 붙여야 클릭 시 메일 앱이 열립니다.
      url: "mailto:mockingbird0@naver.com",
    },
  ],
};
