export const NAV_SECTIONS = ['about', 'experience', 'expertise', 'projects', 'github', 'contact'] as const
export type NavSection = (typeof NAV_SECTIONS)[number]
