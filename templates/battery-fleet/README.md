# Battery fleet

The battery level of up to twelve devices at a glance, one gauge each.

- Green from 50 %, amber below 50 %, red below your **low** mark (20 % by default).

## Settings

| Setting | Default |
| :--- | :--- |
| Items | one battery field (0 to 100) per device, each with a label |
| Low below (%) | 20 |
| Title | none |

## Example push

```json
{ "north_gate": 86, "pump_house": 43, "greenhouse": 12 }
```

To be told when one runs low, add a rule on that device's field from the chart's Alerts section.
