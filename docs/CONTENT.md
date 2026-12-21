# Updating content

All content is typed data in `src/data`. Text that appears in both languages is written as `{ id, en }`.
After any change run `npm test` (it checks references, locale keys and the content rules) and `npm run build`.

## Where things live

| What                                                                 | File                                                       |
| -------------------------------------------------------------------- | ---------------------------------------------------------- |
| Name, role, contact links, availability, CV link, avatar, About text | `src/data/profile.ts`                                      |
| Jobs and organisation roles                                          | `src/data/experience.ts`                                   |
| Degree and certificates                                              | `src/data/education.ts`                                    |
| Projects and case studies                                            | `src/data/projects.ts`                                     |
| Where each project's facts come from (maintainers only)              | `src/data/sources.ts`                                      |
| Skill groups                                                         | `src/data/skills.ts`                                       |
| Curated repositories in the GitHub section                           | `src/data/github.ts`                                       |
| "How I work" tabs                                                    | `src/data/workflow.ts`                                     |
| Buttons, headings and other UI text                                  | `src/locales/id/common.json`, `src/locales/en/common.json` |

## Add a project

1. Add an object to `projects` in `src/data/projects.ts` with a new `slug`.
2. `featured: true` puts it on the home page; `caseStudy: true` gives it a full case study page
   (fill `background`, `problem`, `objectives`, `approach` and `challenges` for that).
3. Pick a `visual` (a drawn illustration, see `components/project/ProjectVisual.tsx`).
4. Add the project's sources to `src/data/sources.ts` under the same slug. The unit tests fail without it.
5. If it belongs to a job, add the slug to that job's `projects` in `experience.ts`.

Only write what a source supports: the CV, the previous portfolio, or the repository itself. No invented
numbers, users, impact or percentages.

## Replace the CV

Put the PDF in `public/files/` (for example `public/files/CV_RianBayuAnanda.pdf`) and set
`cvUrl: '/files/CV_RianBayuAnanda.pdf'` in `profile.ts`. Today the link points to the copy on the previous
portfolio, which stops working if that site is taken down.

## Replace the photo

Save a square image as `public/avatar.webp` (512 × 512 is enough) and update `about.avatarAlt` in both locale
files so the description matches the new picture.

## GitHub section

`npm run github:data` writes `github-candidates.json` (ignored by git) with public, non-fork repositories.
Repositories whose name contains "Up2Date" are dropped by the script and by the `isExcludedRepo` check in
`github.ts`, which the tests also cover. Choose the entries for `repos` by hand: a public repository is not
automatically one you may show. Set `GITHUB_TOKEN` only in your shell for a higher rate limit, never with a
`VITE_` prefix.

## Availability

`available` in `profile.ts` shows the "Available" status. Set it to `false` when it no longer applies.
