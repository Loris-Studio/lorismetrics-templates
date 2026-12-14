// ../template-sdk/packages/template-sdk/dist/builders.js
var clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== void 0));
var el = (type, props) => ({ type, ...clean(props) });
function card(body, header) {
  return header ? { header: clean(header), body } : { body };
}
function columns(cols, opts = {}) {
  return el("columns", { ...opts, columns: cols.map((c) => Array.isArray(c) ? { body: c } : clean(c)) });
}
function stack(body, opts = {}) {
  return el("stack", { ...opts, body });
}
function stat(opts) {
  return el("stat", opts);
}
function text(value, opts = {}) {
  return el("text", { text: value, ...opts });
}
function chart(opts) {
  return el("chart", { ...opts, series: opts.series.map((s) => clean(s)) });
}

// ../template-sdk/packages/template-sdk/dist/render.js
function defineRender(render) {
  return render;
}
function round(v, decimals = 0) {
  const f = 10 ** decimals;
  return Math.round(v * f) / f;
}

// templates/error-budget/src/render.ts
var render_default = defineRender((config, data) => {
  const day = data.day ?? {};
  const errors = day[config.errors]?.series ?? [];
  const requests = day[config.requests]?.series ?? [];
  let e = 0;
  let r = 0;
  const rate = [];
  for (let i = 0; i < Math.max(errors.length, requests.length); i++) {
    const ei = errors[i];
    const ri = requests[i];
    if (typeof ei === "number" && typeof ri === "number" && ri > 0) {
      e += ei;
      r += ri;
      rate.push(round(100 * ei / ri, 3));
    } else rate.push(null);
  }
  const allowed = 1 - config.slo / 100;
  const success = r > 0 ? 1 - e / r : null;
  const used = success !== null && allowed > 0 ? (1 - success) / allowed : null;
  const left = used !== null ? Math.max(0, 1 - used) : null;
  const color = left === null ? "muted" : left <= 0 ? "critical" : left < 0.25 ? "warning" : "ok";
  return card(
    [
      columns([
        [stat({ label: "Success, 24 h", value: success !== null ? round(success * 100, 3) : null, unit: "%", size: "l", color })],
        { body: [stat({ label: "Budget left", value: left !== null ? round(left * 100, 1) : null, unit: "%", size: "l", color })], align: "end" }
      ]),
      stack(
        [
          chart({ kind: "bar", height: 48, yAxis: { unit: "%" }, series: [{ data: rate, color: "critical", label: "Error rate" }] }),
          text(r > 0 ? `SLO ${config.slo}% · ${round(e, 0)} errors in ${round(r, 0)} requests (hourly means)` : "No requests in the last 24 hours", { style: "caption" })
        ],
        { gap: 4 }
      )
    ],
    { title: config.label ?? "Error budget" }
  );
});
export {
  render_default as default
};
