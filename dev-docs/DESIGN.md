# vis.gl website design

The rules behind `styles/site.css`. They cover the main vis.gl pages; project documentation sites
under `/math.gl/` and similar paths have their own themes.

## Rules

- **Type:** Figtree only, self-hosted in `styles/fonts`. Weight 500 for titles, 600 for names in
  lists and cards, 400 for everything else.
- **Three sizes:** display (one `h1` per page), title (`h2`) and body. Fine print is for legal text.
  Tell lines of the same size apart with weight and color, not another size.
- **Sentence case**, with no all-caps labels. Framework names keep their own spelling: `deck.gl`.
- **Color:** use the tokens. Text is neutral; the brand red marks links and the current page. On the
  indigo field use `--color-accent-on-field`, because the brand red is too dark to read there.
- **Separate with space**, not boxes, borders, dividers or shadows.
- **Pictures** are 3:2 tiles. Add logos and diagrams to the list in `components/thumbnail.js` so they
  are not cropped.
- **Logos:** the vis.gl mark comes from
  [OpenJS artwork](https://github.com/openjs-foundation/artwork/tree/main/projects/vis.gl):
  `visgl-icon-on-dark.svg` on the indigo field, `visgl-icon.svg` elsewhere. Supporters' logos sit
  together in `components/community-section.js` at a similar visual weight.
- **Alignment:** everything starts on the left page margin or on the second column of a `split`.

## Before opening a pull request

1. Build with `yarn --cwd website build` and check the result, not only `yarn dev`: the CSS is
   processed differently in production.
2. Look at every page at 1440 px and 390 px wide, and at the sizes in between: 744 px (iPad mini) and
   951 px (iPhone Duo, open; closed it is 382 px). Nothing is clipped or scrolls sideways, and
   pictures do not fill the screen.
3. Count the text sizes on the page: three, plus fine print.
4. Check text contrast: at least 4.5:1.
5. Move through the header with the keyboard, including the phone menu.
