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

[`project-sites.json`](project-sites.json) says which branch each project's docs come from:

- `npmPackage` follows the release branch of the latest version on npm, such as `5.0-release` for math.gl
  5.0.7. Patches to older releases are ignored. The branch must include the latest release.
- `branch` follows a fixed branch. Use it for a project without release branches or a stable release.

[`update-project-docs.yml`](.github/workflows/update-project-docs.yml) then publishes them:

1. A project starts the workflow when its docs change. It also runs once a day for all projects.
2. The workflow opens a pull request that moves the project's pin, or updates the one that is open.
3. Netlify builds the whole site with the new pin and links a deploy preview.
4. If the build passes, GitHub merges the pull request and Netlify deploys it. If it fails, the pull
   request stays open and the other projects are not affected.

To publish sooner, run **Update project docs** from the Actions tab.

To start the workflow from a project, add this file to its default branch and its latest release branch:

```yaml
name: Update vis.gl

on:
  push:
    branches: [master, '*-release']
    paths: ['docs/**', 'website/**']

permissions: {}

jobs:
  update:
    if: github.repository_owner == 'visgl'
    runs-on: ubuntu-latest
    steps:
      - run: gh workflow run update-project-docs.yml --repo visgl/vis.gl --field project=math.gl
        env:
          GH_TOKEN: ${{ secrets.VISGL_WEBSITE_TOKEN }}
```

`VISGL_WEBSITE_TOKEN` is a fine-grained token with only **Actions: Read and write** on `visgl/vis.gl`.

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
