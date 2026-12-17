---
title: Querying aggregated measurements
description: "Query the hourly and daily aggregates of your measurements in the lakehouse, calculate statistics from the stored values, and read the value distribution."
weight: 45
layout: bundle
outputs:
  - html
  - json
  - markdown
sector:
  - data_analytics
---

The Lake Analytics service aggregates your measurements into hourly and daily tables in your lakehouse. Use these tables for reports and statistics over long time ranges. A query on the aggregates reads one row per device and hour or day, instead of every measurement.

The aggregate tables are in the same catalog as the other tables of your lakehouse. You use the same credentials and the same Apache Iceberg clients. For details, see [Connecting to the lakehouse](/streaming-lake-ingestion/connecting-to-the-lakehouse/).

{{< c8y-admon-info >}}
The aggregate tables are part of a preview. Preview releases change the columns when necessary. A change requires manual work: your operator drops the aggregate tables. The service then rebuilds them from the measurement tables. The rebuilt tables go back only as far as the measurement tables hold data. Until the rebuild is complete, the aggregate tables contain no data for the missing time.
{{< /c8y-admon-info >}}

### Aggregate tables {#aggregate-tables}

For each measurement table, the service creates two aggregate tables:

* `cdc_measurement_hourly.<fragment>` contains one row per device and UTC hour.
* `cdc_measurement_daily.<fragment>` contains one row per device and UTC day.

The table name is the same as the name of the measurement table. For example, the service aggregates `cdc_measurement.c8y_Battery` into `cdc_measurement_hourly.c8y_Battery` and `cdc_measurement_daily.c8y_Battery`.

The service partitions both tables by the month of `bucket_start`. Filter on `bucket_start` to make your queries fast. The service only appends rows. The tables contain no delete files.

### Columns {#aggregate-columns}

Each aggregate table contains the following columns:

| Column | Type | Content |
| --- | --- | --- |
| `source` | string | The [managed object ID](/concepts/domain-model/#object-identification) of the device. |
| `bucket_start` | timestamptz | The start of the hour or the day, in UTC. |
| `time` | timestamptz | The time of the earliest measurement in the row. If the row contains no measurement, `time` is equal to `bucket_start`. |
| One column per series | struct | The aggregated values of the series. The column has the same name as the series column in the measurement table, such as `voltage`. |

The names of the series columns follow the same rules as in the measurement tables. For details, see [Naming](/streaming-lake-ingestion/understanding-the-lakehouse/#naming).

#### Held time {#held-time}

Some values describe time, not measurements. A measurement holds its value until the next measurement of the series arrives, for a maximum of 60 minutes. The held time of a series is the time in which the series has a value. For example, a series with one measurement every 10 minutes has a held time of 3,600 seconds per hour.

#### Series values {#series-values}

Each series column contains the following values:

| Value | Type | Content |
| --- | --- | --- |
| `first`, `first_time` | decimal, timestamptz | The first measurement of the row and its time. |
| `unit` | string | The unit of `first`. |
| `min`, `min_time` | decimal, timestamptz | The smallest value and its time. If two measurements have the same value, the earlier time applies. |
| `max`, `max_time` | decimal, timestamptz | The largest value and its time. If two measurements have the same value, the earlier time applies. |
| `last`, `last_time` | decimal, timestamptz | The last measurement and its time. |
| `count` | long | The number of measurements. |
| `sum` | decimal | The sum of all values. |
| `m2` | double | The sum of the squared differences between each value and the mean. Use it to calculate the variance. |
| `tw_sum` | double | The sum of each value multiplied by its held time in seconds. Use it to calculate the time-weighted mean. |
| `bins`, `bins_scale` | list&lt;struct&lt;k int, s int&gt;&gt;, int | The value distribution of the held time. For details, see [Value distribution](#value-distribution). |
| `max_gap_s` | int | The longest time in seconds between two measurements. The time from the previous measurement to the first measurement of the row is included. |
| `change_count` | int | The number of measurements with a value that is different from the previous measurement. |
| `pos_delta` | double | The sum of all increases between two consecutive measurements. |
| `neg_delta` | double | The sum of all decreases between two consecutive measurements, as a positive number. |

Decimal values have a precision of 38 and a scale of 9, the same as in the measurement tables.

#### Rows without measurements {#rows-without-measurements}

A series column contains one of the following states:

* **Measurements in the row:** `count` is 1 or more. All values are set.
* **Held time only:** `count` is 0. A measurement from an earlier hour holds its value into this row. `last` and `last_time` contain that earlier measurement. `bins`, `bins_scale`, and `tw_sum` contain the held time. `change_count`, `pos_delta`, and `neg_delta` are 0. All other values are NULL.
* **No data:** The whole series column is NULL.

Use `count > 0` to select rows with measurements.

### Calculating results {#calculating-results}

Calculate statistics from the stored values as follows:

| Result | Calculation | Rows to use |
| --- | --- | --- |
| Mean | `sum / count` | `count > 0` |
| Variance | `m2 / (count - 1)` | `count > 1` |
| Standard deviation | The square root of the variance | `count > 1` |
| Held time in seconds | The sum of `s` over all entries of `bins` | All rows |
| Time-weighted mean | `tw_sum` divided by the held time in seconds | Held time greater than 0 |
| Share of held time | The held time divided by 3,600 for an hour, or by 86,400 for a day | All rows |

The time-weighted mean weights each value by the time that it holds. Use it for series with irregular measurement intervals. The mean weights each measurement equally.

#### Combining rows {#combining-rows}

To calculate one result for several rows, such as a week of hourly rows, combine the values as follows:

* `count`, `sum`, `tw_sum`, `change_count`, `pos_delta`, `neg_delta`, and the held time: Add the values of all rows.
* `min` and `max`: Use the smallest or the largest value and its time. If two rows have the same value, use the earlier time.
* `first`: Use the value of the row with the earliest `first_time`.
* `last`: Use the value of the row with the latest `last_time`.
* `max_gap_s`: Use the largest value of all rows.
* `m2`: Use the formula below. Use only rows with `count > 0`.

The combined `m2` is the sum of the `m2` values of all rows, plus the sum of `count × (row mean − combined mean)²` over all rows. The row mean is `sum / count` of the row. The combined mean is the combined `sum` divided by the combined `count`. [Example query 3](#example-mean-and-standard-deviation) shows this calculation.

#### Value distribution {#value-distribution}

The `bins` value contains a histogram of the held time. Each entry contains a key `k` and the held time `s` in seconds. The time that the series holds a value inside the range of a bin counts for that bin. The distribution describes the share of time, not the share of measurements.

The key and `bins_scale` give the value range of a bin. `bins_scale` is an integer from −4 to 16. A higher scale gives narrower bins. The value range of a bin is as follows:

| Key | Value range |
| --- | --- |
| 0 | Exactly 0 |
| 2 or more | Greater than 2^(k × 2^(−bins_scale) − 64), up to and including 2^((k + 1) × 2^(−bins_scale) − 64) |
| −2 or less | The range of the positive key with the same absolute value, multiplied by −1 |
| 1 | Greater than 0, up to and including the lower bound of the lowest positive bin of the row |
| −1 | The range of key 1, multiplied by −1 |

For example, at `bins_scale` 0, key 63 contains the values greater than 0.5 and up to 1.

To estimate a percentile of the held time in a time window, do the following steps:

1. Read the `bins` and `bins_scale` values of all rows in the window.
2. Calculate the value range of each entry.
3. Limit each value range to the smallest and the largest value of the window.
4. Sort the entries by value range.
5. Add the held time of the entries in this order.
6. Stop at the entry where the sum reaches the percentile, for example 95% of the total held time.
7. Interpolate linearly between the lower and upper bound of that entry.

The result is an estimate. The width of the bin limits its error.

### Data freshness {#data-freshness}

The service writes an hourly row 50 minutes after the end of the hour. It checks for new data every 10 minutes. The hourly table therefore ends 50–120 minutes before the current time. The service writes a daily row after the last hourly row of the UTC day. The daily table ends up to 1 day and 1 hour before the current time. For the most recent values, query the measurement table.

The service does not change a row after it writes the row. A measurement that arrives more than 50 minutes after the end of its hour is not in the aggregate tables. The measurement table contains it. A late measurement also affects the next rows: up to 60 minutes of held time, and the first `change_count`, `pos_delta`, `neg_delta`, and `max_gap_s` values.

{{< c8y-admon-info >}}
The values in this section are default values. Your operator sets the wait time after the end of the hour, the interval between the checks, and the maximum held time of a measurement.
{{< /c8y-admon-info >}}

### Example queries {#example-queries}

The following queries use Spark SQL and the `c8y_Battery` table from [Measurements](/streaming-lake-ingestion/understanding-the-lakehouse/#measurements). They refer to tables by namespace and table name only. Add the name of your catalog as a prefix, or set the catalog as the default with `USE`. Spark shows timestamps in the time zone of the session. To see the bucket times in UTC, set `spark.sql.session.timeZone` to `UTC`.

Other query engines sometimes need small changes, such as quotes around value names like `count` or `first`, or another function to unroll a list. For details, see [Querying the lakehouse](/streaming-lake-ingestion/querying-the-lakehouse/).

#### Hourly mean per device {#example-hourly-mean}

To get the mean voltage of each hour of a day for one device, query the hourly table:

```sql
SELECT h.bucket_start,
       h.voltage.sum / h.voltage.count AS mean_voltage,
       h.voltage.unit AS unit
FROM cdc_measurement_hourly.c8y_Battery h
WHERE h.source = '47635'
  AND h.bucket_start >= TIMESTAMP '2026-04-02 00:00:00 UTC'
  AND h.bucket_start < TIMESTAMP '2026-04-03 00:00:00 UTC'
  AND h.voltage.count > 0
ORDER BY h.bucket_start
```

#### Daily minimum and maximum {#example-daily-min-max}

To get the lowest and the highest voltage of each day of a month, and when they occurred, query the daily table:

```sql
SELECT d.source, d.bucket_start,
       d.voltage.min AS min_voltage, d.voltage.min_time AS min_time,
       d.voltage.max AS max_voltage, d.voltage.max_time AS max_time
FROM cdc_measurement_daily.c8y_Battery d
WHERE d.bucket_start >= TIMESTAMP '2026-04-01 00:00:00 UTC'
  AND d.bucket_start < TIMESTAMP '2026-05-01 00:00:00 UTC'
  AND d.voltage.count > 0
ORDER BY d.source, d.bucket_start
```

#### Mean and standard deviation over a week {#example-mean-and-standard-deviation}

To get the mean and the standard deviation of the voltage of each device over a week, combine the hourly rows:

```sql
WITH hours AS (
  SELECT h.source,
         h.voltage.count AS n,
         CAST(h.voltage.sum AS DOUBLE) AS total,
         h.voltage.m2 AS m2
  FROM cdc_measurement_hourly.c8y_Battery h
  WHERE h.bucket_start >= TIMESTAMP '2026-04-06 00:00:00 UTC'
    AND h.bucket_start < TIMESTAMP '2026-04-13 00:00:00 UTC'
    AND h.voltage.count > 0
),
devices AS (
  SELECT source, SUM(n) AS n, SUM(total) / SUM(n) AS mean
  FROM hours
  GROUP BY source
)
SELECT d.source, d.mean,
       SQRT(SUM(h.m2 + h.n * POWER(h.total / h.n - d.mean, 2)) / (d.n - 1)) AS std_dev
FROM hours h JOIN devices d ON h.source = d.source
WHERE d.n > 1
GROUP BY d.source, d.mean, d.n
```

#### Last value per device {#example-last-value}

To get the last aggregated voltage of each device, select the row with the latest `last_time`. Limit the time window to keep the query fast:

```sql
SELECT source, last_voltage, last_time
FROM (
  SELECT h.source,
         h.voltage.last AS last_voltage,
         h.voltage.last_time AS last_time,
         ROW_NUMBER() OVER (PARTITION BY h.source ORDER BY h.voltage.last_time DESC) AS rn
  FROM cdc_measurement_hourly.c8y_Battery h
  WHERE h.bucket_start >= TIMESTAMP '2026-04-01 00:00:00 UTC'
    AND h.voltage IS NOT NULL
) t
WHERE rn = 1
```

#### Held time and time-weighted mean per day {#example-held-time}

To get the held time, the share of held time, and the time-weighted mean of each day, unroll the `bins` list with `explode`:

```sql
SELECT f.source, f.bucket_start,
       SUM(f.bin.s) AS held_seconds,
       SUM(f.bin.s) * 100.0 / 86400 AS held_percent,
       f.tw_sum / NULLIF(SUM(f.bin.s), 0) AS time_weighted_mean
FROM (
  SELECT d.source, d.bucket_start,
         d.voltage.tw_sum AS tw_sum,
         explode(d.voltage.bins) AS bin
  FROM cdc_measurement_daily.c8y_Battery d
  WHERE d.bucket_start >= TIMESTAMP '2026-04-01 00:00:00 UTC'
    AND d.bucket_start < TIMESTAMP '2026-05-01 00:00:00 UTC'
) f
GROUP BY f.source, f.bucket_start, f.tw_sum
ORDER BY f.source, f.bucket_start
```

A day with a held time below 100% has periods without a value, for example because the device was offline for more than 60 minutes.
