# Vatatu brand assets

Logo, icons and colours for Vatatu Limited and the marketing site.

Vatatu means "three" in Shona. The mark is two code brackets with three dots between them, rising from coral to green to marigold. The brackets stand for software. The dots stand for steady progress, kept safe in the middle.

## Folders

| Folder | What's in it |
|---|---|
| `logo/svg` | Master logo files. Use these wherever you can. |
| `logo/png` | PNG exports with transparent backgrounds, for tools that can't take SVG. |
| `icons` | Favicons, the Apple touch icon, PWA icons, the app store icon and `site.webmanifest`. |
| `social` | Share image for link previews (`og-image.png`, 1200 × 630). |
| `brand` | Colour, font and radius tokens as CSS variables and JSON. |

## Which logo to use

- **`vatatu-logo.svg`** is the default, for headers, documents and email signatures.
- **`vatatu-logo-stacked.svg`** is for square or narrow spaces.
- **`vatatu-mark.svg`** is the mark on its own, for avatars and small spaces.
- **`vatatu-wordmark.svg`** is the name on its own, where the mark already appears nearby.
- Files ending in **`-reversed`** are for dark backgrounds.

The text in every logo file has been converted to outlines, so it doesn't need the fonts installed.

## Colours

| Name | Hex | Use |
|---|---|---|
| Ink | `#17202C` | Text, brackets on light backgrounds, dark backgrounds |
| Chalk | `#F6F4EF` | Page background, brackets on dark backgrounds |
| Coral | `#E0674A` | First (bottom) dot |
| Field green | `#1E6B52` | Middle dot on light backgrounds |
| Light green | `#3FA37F` | Middle dot on dark backgrounds |
| Marigold | `#E2A229` | Top dot |
| Muted | `#5B6470` | Secondary text on light backgrounds |

Coral and marigold are accent colours. Don't use them for body text, because they're too light to read comfortably on chalk.

## Type

- **Sora Bold** for the wordmark and headings.
- **Inter** for body text and UI.

Both are free under the SIL Open Font License, from Google Fonts or the `@fontsource` packages.

## Favicon setup

Copy the files in `icons/` to the site's public root, then add:

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:image" content="https://[YOUR DOMAIN]/og-image.png">
```

## Don'ts

- Don't change the dot order or colours. They always run coral, green, marigold from bottom to top.
- Don't put a shape or outline around the dots. It makes them look like traffic lights.
- Don't join the brackets to the dots with lines. That turns them into arrows.
- Don't stretch, rotate or recolour the brackets outside ink and chalk.
- Leave clear space around the logo at least as wide as one bracket.
