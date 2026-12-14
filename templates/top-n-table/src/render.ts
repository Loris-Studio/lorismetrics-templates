// Top N: the latest value of each configured field, ranked, as rows with a bar each.
import { card, columns, defineRender, num, progress, round, stack, text } from '@lorismetrics/template-sdk';

type Item = { field: string; label?: string };
type Config = { items: Item[]; count: number; order: 'highest' | 'lowest'; unit?: string; title?: string };

export default defineRender<Config>((config, data) => {
  const now = data.now ?? {};
  const ranked = config.items
    .map((it) => ({ label: it.label || it.field, value: num(now[it.field]?.last) }))
    .filter((r): r is { label: string; value: number } => r.value !== null)
    .sort((a, b) => (config.order === 'lowest' ? a.value - b.value : b.value - a.value))
    .slice(0, config.count);

  if (ranked.length === 0) return card([text('No values yet', { style: 'caption' })], { title: config.title });

  const top = Math.max(...ranked.map((r) => Math.abs(r.value)), 1e-9);
  const unit = config.unit ? ` ${config.unit}` : '';
  return card(
    [
      stack(
        ranked.map((r, i) =>
          stack(
            [
              columns([
                { body: [text(`${i + 1}. ${r.label}`)], weight: 3 },
                { body: [text(`${round(r.value, 2)}${unit}`, { align: 'end' })], weight: 1, align: 'end' },
              ]),
              progress({ value: Math.abs(r.value), min: 0, max: top, color: i === 0 ? 'accent' : 'muted' }),
            ],
            { gap: 2 },
          ),
        ),
        { gap: 8 },
      ),
    ],
    { title: config.title },
  );
});
