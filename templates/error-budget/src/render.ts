// Error budget: the success rate over 24 hours against the SLO, and how much of the day's error
// budget is left. Errors and requests are per push (a count or a rate); hourly means keep their ratio.
import { card, chart, columns, defineRender, round, stack, stat, text, type Color } from '@lorismetrics/template-sdk';

type Config = { errors: string; requests: string; slo: number; label?: string };

export default defineRender<Config>((config, data) => {
  const day = data.day ?? {};
  const errors = day[config.errors]?.series ?? [];
  const requests = day[config.requests]?.series ?? [];

  // Only hours with both values count.
  let e = 0;
  let r = 0;
  const rate: (number | null)[] = [];
  for (let i = 0; i < Math.max(errors.length, requests.length); i++) {
    const ei = errors[i];
    const ri = requests[i];
    if (typeof ei === 'number' && typeof ri === 'number' && ri > 0) {
      e += ei;
      r += ri;
      rate.push(round((100 * ei) / ri, 3));
    } else rate.push(null);
  }

  const allowed = 1 - config.slo / 100; // the error fraction the SLO allows
  const success = r > 0 ? 1 - e / r : null;
  const used = success !== null && allowed > 0 ? (1 - success) / allowed : null;
  const left = used !== null ? Math.max(0, 1 - used) : null;
  const color: Color = left === null ? 'muted' : left <= 0 ? 'critical' : left < 0.25 ? 'warning' : 'ok';

  return card(
    [
      columns([
        [stat({ label: 'Success, 24 h', value: success !== null ? round(success * 100, 3) : null, unit: '%', size: 'l', color })],
        { body: [stat({ label: 'Budget left', value: left !== null ? round(left * 100, 1) : null, unit: '%', size: 'l', color })], align: 'end' },
      ]),
      stack(
        [
          chart({ kind: 'bar', height: 48, yAxis: { unit: '%' }, series: [{ data: rate, color: 'critical', label: 'Error rate' }] }),
          text(r > 0 ? `SLO ${config.slo}% · ${round(e, 0)} errors in ${round(r, 0)} requests (hourly means)` : 'No requests in the last 24 hours', { style: 'caption' }),
        ],
        { gap: 4 },
      ),
    ],
    { title: config.label ?? 'Error budget' },
  );
});
