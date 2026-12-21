/** Resolve a file in /public that works with both absolute (site) and relative (preview) base paths. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
