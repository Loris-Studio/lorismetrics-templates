# Top N

Which of your fields are highest (or lowest) right now: up to twenty fields ranked by their latest value,
the top few shown as rows with a bar each.

Good for latency per region, queue depth per worker, sales per shop, disk use per host.

## Settings

| Setting | Default |
| :--- | :--- |
| Items | the fields to rank (1 to 20), each with an optional label |
| How many | 5 |
| Order | highest first (or lowest) |
| Unit, Title | none |

Fields with no value yet are left out.

## Example push

```json
{ "lat_eu": 41.2, "lat_us": 63.8, "lat_ap": 182.4 }
```
