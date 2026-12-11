# Admin (content editor)

The site has a browser-based editor at **https://<your-domain>/admin/**, powered by
[Sveltia CMS](https://github.com/sveltia/sveltia-cms). It edits the Markdown files in
`src/content/news/` and `src/content/tools/` directly in this repository.

- **Files:** `public/admin/index.html` (loads the pinned Sveltia version) and
  `public/admin/config.yml` (collections and fields; mirrors `src/content.config.ts`).
- **Sign-in:** "Sign in with Token" using a GitHub fine-grained personal access token with
  *Contents: Read and write* on the site’s own repository only. The token is stored in that
  browser's local storage; revoke it on GitHub if a device is lost.
- **Publishing:** every save is a commit to `main` and triggers "Build and deploy"
  (live in 1–2 minutes). If a save breaks the schema, the build fails and the live site
  stays on the previous version; fix the field and save again. Every change can be
  reverted from the Git history.
- **Images:** article covers upload to `public/images/news/`, tool logos to `public/logos/`.
  Only use own or properly licensed images (see `EDITORIAL.md`).
- **Changing the schema:** when a field is added to `src/content.config.ts`, add it to
  `public/admin/config.yml` in the same PR.
- **Upgrading Sveltia:** change the pinned version in `public/admin/index.html` and test
  on a branch first; Sveltia is still in beta.
