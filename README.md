# graftwood.dev

The marketing site for [Graftwood](https://github.com/graftwood/graftwood),
a static [Astro](https://astro.build) site served by GitHub Pages at
https://graftwood.dev.

```sh
pnpm install
pnpm dev       # http://localhost:4321
pnpm check     # type-check .astro and .ts files
pnpm build     # static site in dist/
```

## Deployment

Every push to `main` runs `.github/workflows/pages.yml`, which type-checks,
builds, and deploys `dist/` to GitHub Pages. Pull requests run the same build
without deploying. `public/CNAME` carries the custom domain.

DNS for `graftwood.dev`, set at the registrar:

| Type | Name | Value |
| --- | --- | --- |
| `A` | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| `CNAME` | `www` | `graftwood.github.io` |

Once the certificate is issued, enable **Enforce HTTPS** in the repository's
Pages settings.
