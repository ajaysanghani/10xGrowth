# 10xGrowth website

See the repository's `CLAUDE.md` for commands, architecture and deployment.

## Shared SaSarjan ecosystem

The ecosystem footer band and the `/ecosystem` page come from
[`@sasarjan/web-core`](https://www.npmjs.com/package/@sasarjan/web-core), pinned to an exact
version in `package.json` (currently **0.3.1**). Site settings live in `site.config.ts`
(server-only); brand tokens (`--swc-*`) are in `src/app/globals.css`. Dependabot opens a weekly
PR for new versions: read the package's CHANGELOG and check the Vercel preview before merging. Don't copy or patch package
components or copy in this repo.
