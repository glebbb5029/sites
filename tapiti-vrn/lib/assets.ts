/** Префикс статического экспорта на GitHub Pages. Должен совпадать с basePath в next.config.mjs */
export const BASE_PATH = '/tapiti-vrn'

/** Путь к локальному ассету из public/ с учётом basePath (без двойного префикса). */
export function asset(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  if (clean.startsWith(`${BASE_PATH}/`)) return clean
  return `${BASE_PATH}${clean}`
}
