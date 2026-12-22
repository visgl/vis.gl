const path = require('path');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'vis.gl',
  tagline: 'Open source tools for geospatial visualization',
  url: 'https://vis.gl',
  baseUrl: '/',
  favicon: '/favicon.svg',
  headTags: [
    // For browsers that do not draw SVG favicons.
    {tagName: 'link', attributes: {rel: 'alternate icon', type: 'image/png', href: '/favicon.png'}}
  ],
  organizationName: 'visgl',
  projectName: 'vis.gl',
  trailingSlash: false,
  onBrokenLinks: 'warn',
  markdown: {hooks: {onBrokenMarkdownLinks: 'warn'}},
  future: {
    // Opt into v4 except cascade layers: the production build polyfills them with :not(#\\#)
    // selectors that outrank the site's own styles.
    v4: {
      removeLegacyPostBuildHeadAttribute: true,
      siteStorageNamespacing: true,
      fasterByDefault: true,
      mdx1CompatDisabledByDefault: true,
      useCssCascadeLayers: false
    },
    faster: true
  },
  staticDirectories: ['static', '../public'],
  presets: [
    [
      'classic',
      {
        docs: false,
        blog: false,
        pages: {path: 'src/pages'},
        theme: {
          customCss: [
            path.resolve(__dirname, '../styles/fonts.css'),
            path.resolve(__dirname, '../styles/site.css')
          ]
        }
      }
    ]
  ],
  themeConfig: {
    colorMode: {defaultMode: 'light', disableSwitch: true, respectPrefersColorScheme: false},
    navbar: {hideOnScroll: false},
    metadata: [
      {name: 'description', content: 'Open source tools for geospatial visualization'},
      {name: 'keywords', content: 'geospatial visualization, deck.gl, luma.gl, math.gl, OpenJS'}
    ]
  },
  plugins: [function yamlLoaderPlugin() {
    return {
      name: 'yaml-loader',
      configureWebpack() {
        return {
          module: {rules: [{test: /\.ya?ml$/, use: [{loader: require.resolve('yaml-loader')}]}]}
        };
      }
    };
  }]
};

module.exports = config;
