//Percy
//Admin: anonymous page-visit statistics (counts only, no personal data).

import { useState } from "react";
import styles from "./PageStats.module.css";

const fmt = (n) => n.toLocaleString("en-IE");

//"2026-11-30" -> "30 Nov"
function shortDay(day) {
  const d = new Date(`${day}T12:00:00Z`);
  return d.toLocaleDateString("en-IE", { day: "numeric", month: "short", timeZone: "UTC" });
}

//A clean axis maximum at or above the biggest value, always even so the
//halfway line is a whole number (4, 6, 10, 20, 30, 40, 60, 100 ...)
function niceMax(n) {
  if (n <= 4) return 4;
  const half = n / 2;
  const pow = 10 ** Math.floor(Math.log10(half));
  for (const step of [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) {
    const h = step * pow;
    if (h >= half && Number.isInteger(h)) return h * 2;
  }
  return 20 * pow;
}

function PageStats({ stats }) {
  const [hover, setHover] = useState(null);
  const [showTable, setShowTable] = useState(false);

  const maxPage = Math.max(1, ...stats.byPage.map((p) => p.total));
  const dayMax = niceMax(Math.max(0, ...stats.daily.map((d) => d.count)));
  const dailyTotal = stats.daily.reduce((s, d) => s + d.count, 0);

  return (
    <section className={styles.stats} aria-labelledby="page-stats-heading">
      <h2 id="page-stats-heading" className={styles.heading}>
        Page visits
      </h2>
      <p className={styles.note}>
        Anonymous counts of pages opened. One person opening a page twice counts
        as two visits. Your own visits from this browser aren&apos;t counted.
      </p>

      {/* Headline numbers */}
      <div className={styles.tiles}>
        <div className={styles.tile}>
          <span className={styles.tileValue}>{fmt(stats.today)}</span>
          <span className={styles.tileLabel}>Today</span>
        </div>
        <div className={styles.tile}>
          <span className={styles.tileValue}>{fmt(stats.last7)}</span>
          <span className={styles.tileLabel}>Last 7 days</span>
        </div>
        <div className={styles.tile}>
          <span className={styles.tileValue}>{fmt(stats.total)}</span>
          <span className={styles.tileLabel}>All time</span>
        </div>
      </div>

      {/* Visits by page: horizontal bars, most visited first */}
      <h3 className={styles.subheading}>Visits by page, all time</h3>
      <ul className={styles.pageBars}>
        {stats.byPage.map((p) => (
          <li key={p.path} className={styles.pageRow}>
            <span className={styles.pageName}>{p.label}</span>
            <span className={styles.barTrack}>
              <span
                className={styles.bar}
                style={{ width: `calc((100% - 9rem) * ${p.total / maxPage})` }}
              />
              <span className={styles.barValue}>
                {fmt(p.total)}
                <span className={styles.barSub}> · {fmt(p.last7)} this week</span>
              </span>
            </span>
          </li>
        ))}
      </ul>

      {/* Last 30 days: one column per day, hover for the exact number */}
      <h3 className={styles.subheading}>
        Last 30 days <span className={styles.subtle}>· {fmt(dailyTotal)} visits</span>
      </h3>
      <div className={styles.chart}>
        <div className={styles.yAxis} aria-hidden="true">
          <span>{fmt(dayMax)}</span>
          <span>{fmt(dayMax / 2)}</span>
          <span>0</span>
        </div>
        <div
          className={styles.plot}
          role="img"
          aria-label={`Daily visits over the last 30 days, ${dailyTotal} in total`}
          onMouseLeave={() => setHover(null)}
        >
          <span className={styles.grid} style={{ bottom: "50%" }} />
          <span className={styles.grid} style={{ bottom: "100%" }} />
          {stats.daily.map((d, i) => (
            <span
              key={d.day}
              className={styles.col}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              tabIndex={0}
              aria-label={`${shortDay(d.day)}: ${d.count} visits`}
            >
              <span
                className={`${styles.colBar} ${hover === i ? styles.colBarActive : ""}`}
                style={{ height: `${(d.count / dayMax) * 100}%` }}
              />
              {hover === i && (
                <span
                  className={styles.tooltip}
                  style={{
                    left: i < 4 ? "0" : i > 25 ? "auto" : "50%",
                    right: i > 25 ? "0" : "auto",
                    transform: i < 4 || i > 25 ? "none" : "translateX(-50%)",
                  }}
                >
                  <strong>{fmt(d.count)}</strong> visit{d.count === 1 ? "" : "s"}
                  <span>{shortDay(d.day)}</span>
                </span>
              )}
            </span>
          ))}
        </div>
        <div className={styles.xAxis} aria-hidden="true">
          <span>{shortDay(stats.daily[0].day)}</span>
          <span>{shortDay(stats.daily[14].day)}</span>
          <span>Today</span>
        </div>
      </div>

      <button
        type="button"
        className={styles.tableToggle}
        onClick={() => setShowTable((s) => !s)}
        aria-expanded={showTable}
      >
        {showTable ? "Hide" : "Show"} daily numbers as a table
      </button>
      {showTable && (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Day</th>
              <th>Visits</th>
            </tr>
          </thead>
          <tbody>
            {[...stats.daily].reverse().map((d) => (
              <tr key={d.day}>
                <td>{shortDay(d.day)}</td>
                <td>{fmt(d.count)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default PageStats;
