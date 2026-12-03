# AGENTS.md

Guidance for AI coding agents working in this repo.

## What this is

The marketing site for **Vatatu Limited**, a small UK software house. Vatatu means "three" in Shona. The company builds its own products (starting with **Kept**, a family organiser app) and takes on a few client projects: websites and software for small businesses, and software for industrial estates.

The first release is a **holding page**. It has a hero with an email sign-up, a "What we're working on" section, a "Why Vatatu?" section, and a footer with the company details.

## Repo layout

| Path | What's there |
|---|---|
| `docs/assets/` | Brand assets. Read `docs/assets/README.md` before touching anything visual. |
| `docs/assets/logo/svg/` | Master logo files, with text already outlined. |
| `docs/assets/icons/` | Favicons, touch and PWA icons, `site.webmanifest`. |
| `docs/assets/social/` | `og-image.png` share image (1200 × 630). |
| `docs/assets/brand/` | Colour, font and radius tokens (`tokens.css`, `tokens.json`). |

The site stack hasn't been chosen yet. When it is, add the build, run and test commands here.

## Brand rules

- Use the tokens in `docs/assets/brand/tokens.css`. Don't hard-code new colours.
- Colours: ink `#17202C`, chalk `#F6F4EF`, coral `#E0674A`, field green `#1E6B52` (light green `#3FA37F` on dark), marigold `#E2A229`, muted text `#5B6470`.
- Coral and marigold are accents only. Never use them for body text.
- Type: Sora (700) for headings and the wordmark, Inter for body and UI. Self-host them or load them from Google Fonts.
- The logo is two code brackets with three dots rising coral, green, marigold from bottom to top. Use the SVGs in `docs/assets/logo/svg/` as they are. Don't redraw, recolour or rearrange the mark. Don't add a shape around the dots, and don't join the brackets to the dots.
- The dots may animate gently on the hero (a staggered rise). Always respect `prefers-reduced-motion`.

## Writing style for site copy

- Plain, warm, direct language. Short sentences.
- No em dashes. Avoid colons in the middle of sentences.
- British English spelling (organiser, colour).
- Don't invent stats, clients, testimonials, prices or launch dates. Use a clear placeholder like `[LAUNCH DATE]` instead.

## Legal and credibility rules

These are must-follows. Flag any change that would break them.

1. **No client names without written permission.** Don't name any client or prospect on the site, or in this repo. Work covered by an NDA stays generic until the owner confirms it can be shared.
2. **Company details in the footer.** UK law requires the registered name (Vatatu Limited), company number, registered office address and place of registration (England and Wales). Keep these on every page. Leave the placeholders in until the real values are provided.
3. **Privacy notice before collecting data.** The email sign-up must link to a privacy notice and must not go live until one exists (UK GDPR). Collect only the email address. No pre-ticked consent boxes.
4. **Cookies.** Don't add analytics or tracking cookies without a consent banner. Prefer cookieless analytics.
5. **Accessibility.** Aim for WCAG 2.2 AA. Use real buttons, links and labels, keep text contrast at 4.5:1 or better, make touch targets at least 44px, and use a single-column layout on phones.

## Working agreements

- Keep changes small and focused. Explain any new dependency before adding it.
- Don't commit secrets, API keys or `.env` files.
- Don't push, deploy or change DNS or hosting without the owner asking.
