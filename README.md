# Front-end Christmas

An online Christmas card built with HTML, CSS, and JavaScript.

![The Christmas card on a wall of ornaments. It reads “Merry Christmas Everyone!”, “Love, Aprewa”, and “Jesus is the gift that perfectly fits the size of every heart.”](screenshot.png)

**Live demo:** https://nanaabat.github.io/front-end-christmas/

That link starts working after this branch is merged and GitHub Pages is turned on. The steps are under [Publish on GitHub Pages](#publish-on-github-pages).

The card keeps the 2018 greeting and the tree, garland, and ornament drawings. Chrome, type, and the card use the shared style in [`design/`](design/README.md): Inter, warm monochrome surfaces, and a light or dark appearance. On a narrow screen the card shrinks and the lines wrap instead of spilling off the page. Appearance follows the system until you pin it with the button in the header.

## Customize the card

### Greeting and message

Edit `index.html`.

- The heading is `Merry Christmas Everyone!`
- The sign-off is `Love, Aprewa`
- The verse is the paragraph with class `message`. The word `JESUS` has the class `tasks`. The lines “perfectly fits” and “of every heart” have the class `emphasis`, so they sit a little larger than the lines around them.

### Colors, type, and appearance

Shared colors, type, radii, and spacing live in [`design/tokens.css`](design/tokens.css). The page follows the system light or dark appearance. The header button pins `data-theme="light"` or `data-theme="dark"` on the document.

The card width is set on `.card` in `app.css`. A phone still uses the column width minus the page padding.

### Pictures

The original page pointed at photos on a desktop, with paths like `file:///Users/nanaabaturkson/Desktop/...`. Those pictures were never committed, so a hosted page could not load them. The drawings in `images/` take their place:

- `images/christmas-balls.svg` is the ornament wallpaper (the old `christmas-balls-wallpapers` photo).
- `images/christmas-tree.svg` is the round tree beside the greeting.
- `images/garland.svg` is the swag above the card (the old `dbjkdbd.gif`).
- `images/sparkle.svg` is the soft light across the card (the old `original.gif`).

To use your own pictures, replace one of those files, or change its `src` / `url(...)` to another file in this repository. A relative path such as `images/my-tree.jpg` works locally and on GitHub Pages. The picture has to live in the repository, because Pages only serves files that are committed.

### Fonts

The page uses [Inter](https://fonts.google.com/specimen/Inter), loaded from Google Fonts in `index.html`. Weights follow the shared scale (425, 525, and 650). Do not embed licensed product fonts. Swap the stylesheet link if you want another freely licensed face, and keep `--font-sans` in `design/tokens.css` in step with it.

### Snow

`app.js` draws the falling snow. When a visitor has asked their system to reduce motion, the snow stays off.

## Publish on GitHub Pages

Pushes to `master` run [`.github/workflows/pages.yml`](.github/workflows/pages.yml). The build job uploads this folder as the `github-pages` artifact. The deploy job waits for that build, then publishes the site. GitHub Pages is set to **GitHub Actions**, and the card is at https://nanaabat.github.io/front-end-christmas/ after a successful deploy.

If a run reports that Pages is not configured, open **Settings → Pages** and set **Source** to **GitHub Actions**, then rerun the workflow.

The home page is `index.html` (the old file was `app.html`).

## Preview locally

From this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/ .
