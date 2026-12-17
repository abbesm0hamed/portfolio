import alchemy from "alchemy";
import { Astro } from "alchemy/cloudflare";
import { config } from "dotenv";

config({ path: "./.env" });
config({ path: "../../apps/web/.env" });

const { GITHUB_TOKEN: githubToken, PUBLIC_SERVER_URL: publicServerUrl } =
  alchemy.env;

if (!githubToken || !publicServerUrl) {
  throw new Error("GITHUB_TOKEN and PUBLIC_SERVER_URL are required to deploy");
}

const app = await alchemy("me");

export const web = await Astro("web", {
  adopt: true,
  assets: "../../apps/web/.cloudflare/output/v1/workers/default/assets",
  bindings: {
    GITHUB_TOKEN: githubToken,
    PUBLIC_SERVER_URL: publicServerUrl,
  },
  cwd: "../../apps/web",
  entrypoint:
    "../../apps/web/.cloudflare/output/v1/workers/default/bundle/entry.mjs",
});

console.log(`Web    -> ${web.url}`);

await app.finalize();
