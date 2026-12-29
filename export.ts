// Static site export via mininext crawl().
// NODE_ENV must be set before dynamically importing mininext/routes.
process.env.NODE_ENV = "production";
const { crawl } = await import("@spirobel/mininext");
const { makeRoutes } = await import("./routes");
const pkg = (await import("./package.json")).default;

const outdir = `${import.meta.dir}/dist`;
const server = Bun.serve({ port: 0, routes: makeRoutes() });
const artifact = await crawl(server.url, outdir, {
  version: pkg.version,
  base: process.env.BASE ?? "",
});
server.stop();

// Copy custom domain CNAME into dist/ for GitHub Pages
await Bun.write(`${outdir}/CNAME`, Bun.file(`${import.meta.dir}/CNAME`));

console.log(`static site in ${outdir}: ${artifact.files.length} files, sha256 ${artifact.sha256}`);
