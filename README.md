# vis.gl

This repository contains the [vis.gl](https://vis.gl) website. It is a statically exported
Docusaurus 3.10 site deployed by Netlify.

The existing framework catalog, showcases, news, blog, and project history are retained here.
[Open Visualization](https://www.openvisualization.org/) provides the broader collaboration
space's current community, governance, and event information.

## Development

Use Node.js 24.14.0 or later and Yarn 4:

```bash
yarn install --immutable
yarn dev
```

Open <http://localhost:3000>. Run the complete validation suite with:

```bash
yarn check
```

See [`dev-docs/DESIGN.md`](dev-docs/DESIGN.md) before changing how pages look.

## Static deployment

`yarn build` exports the main website to `out/`. Netlify publishes that directory whenever the
default branch is updated.

### Project documentation

The site also hosts documentation built by other vis.gl projects. Each project in
[`project-sites.json`](project-sites.json) is a Git submodule under `projects/`, pinned to a commit.
`yarn build` installs and builds each one with its configuration from `project-site-configs/`, then
copies the result to its mount path, for example `/math.gl`.

#### Publishing project updates

1. A change merges to the default branch of a project, such as math.gl.
2. Within a day, Dependabot opens a pull request here that moves that project's pin
   ([`.github/dependabot.yml`](.github/dependabot.yml)). Each project gets its own pull request, so one
   that fails to build does not hold back the others.
3. Netlify builds the whole site with the new pin and links a deploy preview.
4. A maintainer checks the preview and merges. Netlify deploys the default branch.

To publish sooner, open **Insights > Dependency graph > Dependabot** and select **Check for updates**.
To move a pin by hand, follow [`AGENTS.md`](AGENTS.md).

#### Documentation for AI tools

[`public/llms.txt`](public/llms.txt) lists the frameworks for AI tools, and the build adds the mounted
projects. Projects that generate Markdown pages have their links repaired and checked during the
build. Links that are still broken are listed at the end of the build log; fix them in the project's
own repository.

`react-google-maps` uses a placeholder API key unless the deployment sets `GOOGLE_MAPS_API_KEY`.

### Future unified documentation navigation

The framework sites remain standalone builds with stable document IDs and their existing URLs.
The root site is intentionally not merging their docs into one sidebar yet. A future Docusaurus
docs-plugin setup can mount each collection under a namespace (`math.gl`, `probe.gl`,
`deck.gl-community`, `tangram.gl`, `dev-tools`, and `react-google-maps`) while retaining these standalone paths
as aliases.

The root `robots.txt` allows indexing of vis.gl while disallowing the `/math.gl/`, `/probe.gl/`,
`/deck.gl-community/`, `/tangram.gl/`, `/react-map-gl/`, `/dev-tools/`, and `/react-google-maps/` mirror trees.
Each mounted project site also includes a matching
`robots.txt` for direct access, although crawlers use the host-level file as the authoritative
policy.

Project builds must generate URLs and assets for their configured mount path. Sources, build
directories, and mount paths are constrained to this repository and its `out/` directory.
`/math`, `/probe`, and `/deck.gl-community` permanently redirect to their canonical project-site
paths.
