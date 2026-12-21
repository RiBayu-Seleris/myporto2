/**
 * Where each project's statements come from, for maintainers only.
 * Kept out of the app on purpose: nothing in src imports this file except tests, so repository
 * names and commit counts never reach the browser bundle. Add an entry for every new project.
 */
export const projectSources: Record<string, string[]> = {
  'drive-landing-page': [
    'repo drive-lp: README.md, ART_DIRECTION.md, ASSET_CREDITS.md, package.json, 9 commits by Rian (Oct to Nov 2026)',
  ],
  'autoclaim-webapp': [
    'repos AutoClaim-V1 and drive: README.md, package.json, 50 commits by Rian',
    'repo admin-autoclaim: package.json, 14 commits by Rian',
  ],
  'selica-landing-page': [
    'old portfolio: SELICA card',
    'repo SelicaUpdated: package.json, 71 of 74 commits by Rian (Feb to Sep 2026)',
  ],
  'insurance-backoffice-migration': [
    'repo scc-v2: README.md (Seleris Credit Cover v2), 3 commits',
    'repo Takaful-BO: README.md, 8 commits',
  ],
  'salvion-ai': ['old portfolio: SALVION AI card', 'repo SalvionLp: package.json, 4 commits by Rian'],
  'open-recruitment-bem': ['CV: BEM Open Recruitment application', 'old portfolio: project card'],
  'maluku-utara-web-app': ['CV and old portfolio: North Maluku provincial government web application'],
  'iff-hybrid-app': ['CV: IFF Hybrid App'],
  'ug-smart': ['CV and old portfolio: MBKM UG-SMART'],
  'camunda-bpmn-thesis': ['CV and old portfolio: thesis'],
}
