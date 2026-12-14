# Error budget

How reliable a service was over the last 24 hours, against your SLO.

- **Success, 24 h**: the share of requests without an error.
- **Budget left**: how much of the day's error budget (the errors your SLO allows) is left. Green above
  25 %, amber below, red when it is spent.
- **The bars**: the error rate per hour.

## Fields

Push two numbers with each snapshot, per push or per interval: **errors** and **requests** (counts or
rates, the same kind for both). Hours where either is missing are left out.

## Settings

| Setting | Default |
| :--- | :--- |
| Errors, Requests | the two fields |
| SLO (%) | 99.9 |
| Label | "Error budget" |

## Default alert rule

**Errors spiking** (off until you switch it on): the hourly mean of errors above 10 for two hours.

## Example push

```json
{ "errors": 2, "requests": 4120 }
```
