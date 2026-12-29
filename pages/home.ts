import { html } from "@spirobel/mininext";

export function homePage() {
  return html`<main>
    <h1 class="logo">NDD</h1>

    <div class="mission">
      <p><strong class="entity">New Decentralized Development</strong> is a group interested in advancing applied cryptography, cybersecurity, visual understanding, new ways to achieve consensus.</p>
      <p>We advise on how to make evidence based, pragmatic decisions, coordinate democratically and build systems that keep our finance, intelligence, physical reality decentralized.</p>
    </div>

    <section aria-labelledby="statements">
      <h2 id="statements">Statements</h2>
      <div class="statements-list">
        <p class="statement-entry"><a href="/statements/1">Forthcoming statement</a></p>
      </div>
    </section>
  </main>`;
}
