# Design Atlas

Four interface languages, rebuilt by hand in React 19 + pure CSS. No UI kit, no template — every radius, shadow, weight and hairline was measured off a reference screenshot and written as a scoped custom-property layer.

## 01 · Reagle

Dark glass workspace. Rail split into four blocks, frosted sidebar, one number at 88 px.

![Reagle](docs/shots/01-reagle.png)

## 02 · Nova

Light neumorphic dashboard. Ghost-white shell, open donut, pastel gradient bars.

![Nova](docs/shots/02-nova.png)

## 03 · Vitals

Warm sand clinical record. Olive filter bar, squircle chips, dot-led timeline.

![Vitals](docs/shots/03-vitals.png)

## 04 · Floor

Cool blue planner. Floating icon rail, analog clock at 4 pm, July calendar, todos.

![Floor](docs/shots/04-floor.png)

## Run

```bash
npm install
npm run dev
```

`#/reagle` · `#/nova` · `#/vitals` · `#/floor`

## Shots

```bash
npm i -D playwright && npx playwright install chromium
npm run build && npx vite preview --port 4173 &
npm run shots
```

Regenerated in CI on every push.

MIT © 2026 Poboking
