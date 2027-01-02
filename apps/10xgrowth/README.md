# 10xGrowth website

See the repository's `CLAUDE.md` for commands, architecture and deployment.

## Shared SaSarjan ecosystem

The footer and the `/ecosystem` page come from
[`@sasarjan/web-core`](https://www.npmjs.com/package/@sasarjan/web-core), pinned to an exact
version in `package.json` (currently **0.6.0**). The package brings the footer's design, the family
logos, the Bharat SaSarjan banner and the WhatsApp invite. 10xGrowth's own footer content stays here:
the top of `site.config.ts` (server-only) says where each part is. Brand tokens (`--swc-*`) are in `src/app/globals.css`. Dependabot opens a weekly
PR for new versions: read the package's CHANGELOG and check the Vercel preview before merging. Don't copy or patch package
components or copy in this repo.
