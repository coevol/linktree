import type { LinkItem } from "@/data/profile";

type Props = LinkItem & {
  /** 이 링크의 클릭 수 */
  clickCount: number;
  /** 카드를 눌렀을 때 호출 (클릭 수 집계용) */
  onClick?: () => void;
};

export default function LinkCard({ id, title, url, description, clickCount, onClick }: Props) {
  // 메일 링크는 새 탭 대신 메일 앱으로 바로 연결합니다.
  const isMail = url.startsWith("mailto:");

  return (
    <a
      href={url}
      target={isMail ? undefined : "_blank"}
      rel={isMail ? undefined : "noopener noreferrer"}
      data-link-id={id}
      onClick={onClick}
      className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 active:translate-y-0 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-emerald-500"
    >
      {/* 오른쪽(클릭 수 + 화살표)과 같은 폭의 빈 공간: 제목이 카드 정중앙에 오도록 맞춥니다. */}
      <span aria-hidden="true" className="w-16 shrink-0" />
      <span className="flex min-w-0 flex-1 flex-col text-center">
        <span className="truncate font-semibold">{title}</span>
        {description && (
          <span className="truncate text-sm text-neutral-500 dark:text-neutral-400">
            {description}
          </span>
        )}
      </span>
      <span className="flex w-16 shrink-0 items-center justify-end gap-1">
        <span className="text-xs tabular-nums text-neutral-400 dark:text-neutral-500">
          {clickCount.toLocaleString("ko-KR")}회
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-5 w-5 shrink-0 text-neutral-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-500"
        >
          <path
            fillRule="evenodd"
            d="M7.21 14.77a.75.75 0 0 1 .02-1.06L11.17 10 7.23 6.29a.75.75 0 1 1 1.04-1.08l4.5 4.25a.75.75 0 0 1 0 1.08l-4.5 4.25a.75.75 0 0 1-1.06-.02Z"
            clipRule="evenodd"
          />
        </svg>
      </span>
    </a>
  );
}
