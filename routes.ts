import { html, type MiniHtmlString } from "@spirobel/mininext";
import { homePage } from "./pages/home";
import { statement1Page } from "./pages/statement1";
import { vulnerability1Page } from "./pages/vulnerability1";

const skeleton = await html`<!doctype html>
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="color-scheme" content="light" />
      <title>${null}</title>
      <meta
        name="description"
        content="New Decentralized Development is a group interested in advancing applied cryptography, cybersecurity, visual understanding, new ways to achieve consensus."
      />
      <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
      <link rel="stylesheet" href="./style.css" />
    </head>
    <body>
      ${null}
    </body>
  </html>`.build(undefined, import.meta.dir);

const page = (title: string, content: MiniHtmlString) =>
  new Response(skeleton.fill(title, content));

export function makeRoutes() {
  return {
    ...skeleton.static_routes,
    "/": () => page("New Decentralized Development", homePage()),
    "/statements/1": () => page("Forthcoming statement", statement1Page()),
    "/vulnerability-assessments/1": () => page("Bittensor post-quantum migration exploit", vulnerability1Page()),
  };
}
