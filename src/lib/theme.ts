export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

/** 저장된 테마가 없으면 OS 설정(prefers-color-scheme)을 따름 */
export function resolveTheme(saved: string | null): Theme {
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/** <head>에서 첫 화면이 그려지기 전에 실행되어 테마 깜빡임을 막는 스크립트 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
