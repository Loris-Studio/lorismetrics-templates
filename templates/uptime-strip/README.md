# Uptime strip

Is it up, and how was the last day?

- **Now**: the latest check, green when up (1), red when down (0).
- **Up, 24 h**: the share of hours that were up the whole hour.
- **The strip**: each of the last 24 hours, up or down.

## Field

Push `1` when a check passes and `0` when it fails, as often as you check. An hour counts as up only if
every check in it was up.

## Default alert rules (off until you switch them on)

- **Down** (critical): a check reports 0.
- **No check** (warning): no push for 15 minutes.

## Example push

```json
{ "up": 1, "latency_ms": 182 }
```
