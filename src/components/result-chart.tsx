"use client";

import type { CSSProperties } from "react";
import { methods } from "@/content/experiment-labels";
import { Reveal } from "./reveal";
export type ChartRow = {
  method: string;
  value: number;
  low: number;
  high: number;
  n: number;
  successes?: number;
};

export function ResultChart({
  rows,
  title,
  percentage = false,
  overview = false,
}: {
  rows: ChartRow[];
  title: string;
  percentage?: boolean;
  overview?: boolean;
}) {
  const format = (value: number) =>
    percentage ? `${(value * 100).toFixed(1)}%` : value.toFixed(3);
  return (
    <Reveal className={overview ? "result-chart overview-chart" : "result-chart"}>
      <div className="chart-heading">
        <h3>{title}</h3>
        <span>95% confidence intervals</span>
      </div>
      <div className="chart-axis" aria-hidden="true">
        <span>{percentage ? "0%" : "0"}</span>
        <span>{percentage ? "25%" : "0.25"}</span>
        <span>{percentage ? "50%" : "0.5"}</span>
        <span>{percentage ? "75%" : "0.75"}</span>
        <span>{percentage ? "100%" : "1"}</span>
      </div>
      <div
        className="chart-rows"
        role="img"
        aria-label={`${title}. ${rows.map((row) => `${methods[row.method].label}: ${format(row.value)}, ${"95% interval"} ${format(row.low)}–${format(row.high)}, n=${row.n}`).join("; ")}`}
      >
        {rows.map((row, index) => (
          <div
            className="chart-row"
            key={row.method}
            data-color={methods[row.method].color}
            style={{ "--row-delay": `${index * 70}ms` } as CSSProperties}
          >
            <div className="bar-label">
              {methods[row.method].label}
              {!overview && (
                <span>
                  {row.successes !== undefined ? `${row.successes}/${row.n}` : `n = ${row.n}`}
                </span>
              )}
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${row.value * 100}%` }} />
              <div
                className="confidence-interval"
                style={{ left: `${row.low * 100}%`, width: `${(row.high - row.low) * 100}%` }}
              >
                <i />
                <i />
              </div>
            </div>
            <div className="chart-reading">
              <strong className="bar-value">{format(row.value)}</strong>
              {overview && (
                <small>
                  {row.successes}/{row.n}
                </small>
              )}
            </div>
          </div>
        ))}
      </div>
      <details className="numeric-table">
        <summary>View values</summary>
        <div className="table-scroll">
          <table>
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr>
                <th scope="col">Method</th>
                <th scope="col">n</th>
                <th scope="col">{title}</th>
                <th scope="col">95% CI</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.method}>
                  <th scope="row">{methods[row.method].label}</th>
                  <td>{row.n}</td>
                  <td>{format(row.value)}</td>
                  <td>
                    {format(row.low)}–{format(row.high)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </Reveal>
  );
}
