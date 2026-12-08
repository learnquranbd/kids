# খেলি আর শিখি · Kids Play & Learn

Static bilingual (বাংলা + English) learning-games site for kids: brain games, ধাঁধা (riddles),
easy math, math quiz, learning tips. Sidebar navigation, no build step — open `index.html` directly.

## Structure

- `index.html` — shell (sidebar, top bar, language switch) + `<script>` tags: `app.js` first, then each module.
- `app.js` — core (`window.Kids`): module registry, sidebar built from the registry, hash router, language, stars, shared helpers.
- `modules/*.js` — one file per section; each calls `Kids.register({ id, group, icon, bn, en, descBn, descEn, render(el) })`.
- `styles.css` — theme, bilingual rules (`body[data-lang]`), all components.

## Adding a module

1. Create `modules/xyz.js`, call `Kids.register(...)` for each page (and `Kids.group(...)` for a new sidebar group).
2. Add `<script src="modules/xyz.js"></script>` to `index.html`. Sidebar, home tiles and prev/next update automatically.
3. Multiple-choice games: use `Kids.roundGame(el, { key, rounds, cols, make(i) })`. Return its result (or a cleanup function) from `render` so key listeners are removed on page change.
4. Use `Kids.after/every` instead of `setTimeout/setInterval` — they are cleared on page change.

## Conventions

- Text: `Kids.t(bn, en)`; numbers: `Kids.n(x)` (Bangla digits in বাংলা mode). Inputs accept Bangla digits via `Kids.normDigits`.
- Storage keys are prefixed `kids-` (stars, lang, best scores, solved riddles, daily routine).
