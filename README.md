# Loris Studio templates

Templates for [Loris Metrics](https://lorismetrics.com), by Loris Studio, and a layout to copy for your own.

| Template | Kind | What it shows |
| :--- | :--- | :--- |
| [Error budget](templates/error-budget) | code | Success rate over 24 hours against your SLO, the error budget left, the hourly error rate |
| [Uptime strip](templates/uptime-strip) | layout | Up or down now, the share of the last day that was up, a strip of each hour |
| [Top N](templates/top-n-table) | code | Up to twenty fields ranked by their latest value, with a bar each |
| [Battery fleet](templates/battery-fleet) | layout | A gauge per device for up to twelve battery levels |

Use them from the app: Gallery → search, then Subscribe or Use on a chart.

## How a template folder works

```
templates/error-budget/
├── template.json      ← read by Loris Metrics
├── README.md          ← read: the template's Overview tab
├── icon.svg           ← read
├── src/render.ts      not read: the source
├── fixtures/*.json    not read: sample data for tests and preview
└── dist/render.js     ← read: the build, committed
```

Loris Metrics reads only `template.json`, the README and icon it names, and `dist/`, at the commit a tag
points to. Everything else here (sources, fixtures, tooling, CI) is for us. Layout templates keep their
card in `card.yaml` and build it to `dist/card.json`.

The [template SDK](https://github.com/Loris-Studio/lorismetrics-template-sdk) has the builders, the `lm-template` CLI
and the [authoring guide](https://github.com/Loris-Studio/lorismetrics-template-sdk/blob/main/docs/authoring.md).

## Working here

```bash
pnpm install
pnpm build       # lm-template build on every template
pnpm test        # validate, draw every fixture, and check dist/ is a fresh build
npx lm-template preview templates/error-budget --fixture burning
npx lm-template preview templates/error-budget --web   # draw it in the browser, redrawn on save
```

Without npm or npx, run the CLI through pnpm:

```bash
pnpm exec lm-template preview templates/error-budget --fixture burning
pnpm exec lm-template preview templates/error-budget --web
pnpm exec lm-template build templates/error-budget
pnpm exec lm-template test templates/error-budget --check-dist
```

## Publishing a version

1. Bump `version` in the template's `template.json`, `pnpm build`, commit `dist/`.
2. Tag `<folder>@<version>`, for example `git tag error-budget@1.1.0`, and push the tag.
3. In Loris Metrics, signed in as Loris Studio: Gallery → My templates → New version (or Publish from GitHub
   the first time: repository `Loris-Studio/lorismetrics-templates`, folder `templates/error-budget`, the tag).

`publisher.code` in each `template.json` is the Loris Studio account's publisher code.

MIT licensed.
