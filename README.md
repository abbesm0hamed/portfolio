# Portfolio

## Local development

Requires Bun and Node.js 24 or later.

```sh
bun install
bun run dev
```

Portless starts the Astro dev server at **https://portfolio.localhost** with an automatically assigned backend port. `bun run dev:web` uses the same setup. The first HTTPS run may prompt for `sudo` to trust Portless's local certificate and start its proxy.

To run Astro directly without the proxy:

```sh
PORTLESS=0 bun run dev
```
