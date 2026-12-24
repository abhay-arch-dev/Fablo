/** Resolve a file in `public/` against Vite's base URL, so assets keep working under a sub-path. */
export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
