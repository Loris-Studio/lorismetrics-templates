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
function text(value, opts = {}) {
  return el("text", { text: value, ...opts });
}
function progress(opts) {
  return el("progress", opts);
}

// ../template-sdk/packages/template-sdk/dist/render.js
function defineRender(render) {
  return render;
}
function num(v) {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}
function round(v, decimals = 0) {
  const f = 10 ** decimals;
  return Math.round(v * f) / f;
}

// templates/top-n-table/src/render.ts
var render_default = defineRender((config, data) => {
  const now = data.now ?? {};
  const ranked = config.items.map((it) => ({ label: it.label || it.field, value: num(now[it.field]?.last) })).filter((r) => r.value !== null).sort((a, b) => config.order === "lowest" ? a.value - b.value : b.value - a.value).slice(0, config.count);
  if (ranked.length === 0) return card([text("No values yet", { style: "caption" })], { title: config.title });
  const top = Math.max(...ranked.map((r) => Math.abs(r.value)), 1e-9);
  const unit = config.unit ? ` ${config.unit}` : "";
  return card(
    [
      stack(
        ranked.map(
          (r, i) => stack(
            [
              columns([
                { body: [text(`${i + 1}. ${r.label}`)], weight: 3 },
                { body: [text(`${round(r.value, 2)}${unit}`, { align: "end" })], weight: 1, align: "end" }
              ]),
              progress({ value: Math.abs(r.value), min: 0, max: top, color: i === 0 ? "accent" : "muted" })
            ],
            { gap: 2 }
          )
        ),
        { gap: 8 }
      )
    ],
    { title: config.title }
  );
});
export {
  render_default as default
};
