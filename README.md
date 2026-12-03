# Front-end Christmas

An online Christmas card built with HTML, CSS, and JavaScript.

![The Christmas card on a wall of ornaments. It reads “Merry Christmas Everyone!”, “Love, Aprewa”, and “Jesus is the gift that perfectly fits the size of every heart.”](screenshot.png)

**Live demo:** https://nanaabat.github.io/front-end-christmas/

That link starts working after this branch is merged and GitHub Pages is turned on. The steps are under [Publish on GitHub Pages](#publish-on-github-pages).

The card keeps the 2018 greeting, the blue verse, the Allura and Sofia lettering, and the small row of icons. On a narrow screen the card shrinks and the lines wrap instead of spilling off the page.

## Customize the card

### Greeting and message

Edit `index.html`.

- The heading is `Merry Christmas Everyone!`
- The sign-off is `Love, Aprewa`
- The verse is the paragraph with class `message`. The word `JESUS` has the class `tasks`. The lines “perfectly fits” and “of every heart” have the class `emphasis`, so they sit a little larger than the lines around them.

### Colors and size

Change the values at the top of `app.css`.

- `--verse` is the blue of the verse.
- `--card-width` and `--card-min-height` set the card on a wide screen. A phone still uses the full width minus a small margin.
- `--overlay` is the dark tint over the card.
- `--paper` is the green behind the ornament wallpaper.
- `--gold` colors the border and the icons.
- `--ink` colors the greeting.

### Pictures

The original page pointed at photos on a desktop, with paths like `file:///Users/nanaabaturkson/Desktop/...`. Those pictures were never committed, so a hosted page could not load them. The drawings in `images/` take their place:

- `images/christmas-balls.svg` is the ornament wallpaper (the old `christmas-balls-wallpapers` photo).
- `images/christmas-tree.svg` is the round tree beside the greeting.
- `images/garland.svg` is the swag above the card (the old `dbjkdbd.gif`).
- `images/sparkle.svg` is the soft light across the card (the old `original.gif`).

To use your own pictures, replace one of those files, or change its `src` / `url(...)` to another file in this repository. A relative path such as `images/my-tree.jpg` works locally and on GitHub Pages. The picture has to live in the repository, because Pages only serves files that are committed.

### Fonts

`JESUS` uses [Allura](https://fonts.google.com/specimen/Allura). The rest of the verse uses [Sofia](https://fonts.google.com/specimen/Sofia). Both are loaded from Google Fonts in `index.html`. The greeting stays in Times, as it did on the original card. Swap the font names in the stylesheet link and in `app.css` if you want a different pair.

### Snow

`app.js` draws the falling snow. When a visitor has asked their system to reduce motion, the snow stays off.

## Publish on GitHub Pages

Every push to `master` runs [`.github/workflows/pages.yml`](.github/workflows/pages.yml). The workflow uploads this folder and deploys it with GitHub Actions.

GitHub Pages is not enabled on this repository yet. After the pull request is merged, turn it on once:

1. Open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.

The workflow cannot change that setting on its own. The following push to `master` publishes the card. You can also open the **Actions** tab and run **Deploy static content to Pages** by hand.

The home page is `index.html` (the old file was `app.html`), which is the address GitHub Pages serves for the project site.

## Preview locally

From this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/ .
