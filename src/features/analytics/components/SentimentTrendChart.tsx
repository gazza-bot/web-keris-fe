"use client";

import { useState } from "react";
import { FilterChip } from "@/shared/components/ui/FilterChip";
import { TIMEFRAME_OPTIONS } from "../constants";
import type { SentimentTrendPoint, TrendTimeframe } from "../types";

type SentimentTrendChartProps = {
  trends: Record<TrendTimeframe, SentimentTrendPoint[]>;
};

const CHART_LEFT = 40;
const CHART_RIGHT = 650;
const CHART_TOP = 24;
const CHART_BOTTOM = 164;
const MAX_PCT = 80;

function toY(pct: number): number {
  const clamped = Math.max(0, Math.min(MAX_PCT, pct));
  return CHART_BOTTOM - (clamped / MAX_PCT) * (CHART_BOTTOM - CHART_TOP);
}

function toX(index: number, total: number): number {
  if (total <= 1) return CHART_LEFT;
  return CHART_LEFT + (index / (total - 1)) * (CHART_RIGHT - CHART_LEFT);
}

export function SentimentTrendChart({ trends }: SentimentTrendChartProps) {
  const [timeframe, setTimeframe] = useState<TrendTimeframe>("1m");
  const points = trends[timeframe];

  const posCoords = points
    .map((p, i) => `${toX(i, points.length)},${toY(p.positive)}`)
    .join(" ");
  const negCoords = points
    .map((p, i) => `${toX(i, points.length)},${toY(p.negative)}`)
    .join(" ");
  const neuCoords = points
    .map((p, i) => `${toX(i, points.length)},${toY(p.neutral)}`)
    .join(" ");

  const firstX = toX(0, points.length);
  const lastX = toX(points.length - 1, points.length);
  const posArea = `${posCoords} ${lastX},${CHART_BOTTOM} ${firstX},${CHART_BOTTOM}`;

  return (
    <div className="flex flex-col gap-4 rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-[18px] font-medium leading-[1.45] text-text-primary">
            Tren sentimen
          </h3>
          <p className="text-[12px] font-normal text-text-secondary">
            Garis vertikal menandai titik pertama perubahan versi aplikasi
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Pilih jangka waktu tren"
        >
          {TIMEFRAME_OPTIONS.map((opt) => (
            <FilterChip
              key={opt.key}
              active={timeframe === opt.key}
              onClick={() => setTimeframe(opt.key)}
            >
              {opt.label}
            </FilterChip>
          ))}
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 680 205"
          className="h-[205px] w-full min-w-[500px]"
          role="img"
          aria-label="Grafik tren sentimen dengan penanda update versi aplikasi"
        >
          {/* Horizontal grid lines */}
          {[0, 20, 40, 60, 80].map((tick) => {
            const y = toY(tick);
            return (
              <g key={tick}>
                <line
                  x1={CHART_LEFT}
                  y1={y}
                  x2={CHART_RIGHT}
                  y2={y}
                  stroke="#E6E9ED"
                  strokeWidth="1"
                />
                <text x="2" y={y + 4} fill="#66717E" fontSize="11">
                  {tick}%
                </text>
              </g>
            );
          })}

          {/* Version update vertical marker lines */}
          {points.map((point, index) => {
            if (!point.isVersionUpdate) return null;
            const x = toX(index, points.length);
            return (
              <g key={`update-${point.label}-${point.version}`}>
                <line
                  x1={x}
                  y1={CHART_TOP - 8}
                  x2={x}
                  y2={CHART_BOTTOM}
                  stroke="#007AA8"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <rect
                  x={Math.min(x - 36, CHART_RIGHT - 74)}
                  y="2"
                  width="74"
                  height="16"
                  rx="4"
                  fill="#E9F5FA"
                  stroke="#007AA8"
                  strokeWidth="0.75"
                />
                <text
                  x={Math.min(x, CHART_RIGHT - 37)}
                  y="13"
                  textAnchor="middle"
                  fill="#007AA8"
                  fontSize="9.5"
                  fontWeight="600"
                >
                  Update {point.version}
                </text>
              </g>
            );
          })}

          {/* Positive area */}
          <polygon points={posArea} fill="#197352" fillOpacity="0.08" />

          {/* Lines: Positif, Negatif, Netral */}
          <polyline
            fill="none"
            stroke="#197352"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={posCoords}
          />
          <polyline
            fill="none"
            stroke="#B93A43"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={negCoords}
          />
          <polyline
            fill="none"
            stroke="#66717E"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={neuCoords}
          />

          {/* Data dots & X-axis labels */}
          {points.map((point, index) => {
            const x = toX(index, points.length);
            return (
              <g key={point.label}>
                <circle
                  cx={x}
                  cy={toY(point.positive)}
                  r="3.5"
                  fill="#197352"
                />
                <circle
                  cx={x}
                  cy={toY(point.negative)}
                  r="3.5"
                  fill="#B93A43"
                />
                <circle cx={x} cy={toY(point.neutral)} r="3" fill="#66717E" />
                <text
                  x={x}
                  y="186"
                  textAnchor="middle"
                  fill="#66717E"
                  fontSize="10.5"
                >
                  {point.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center gap-5 text-[13px] font-normal leading-[1.45]">
        <span className="inline-flex items-center gap-1.5 text-success">
          <span className="h-2.5 w-2.5 rounded-full bg-success" />
          Positif
        </span>
        <span className="inline-flex items-center gap-1.5 text-danger">
          <span className="h-2.5 w-2.5 rounded-full bg-danger" />
          Negatif
        </span>
        <span className="inline-flex items-center gap-1.5 text-text-secondary">
          <span className="h-2.5 w-2.5 rounded-full bg-text-secondary" />
          Netral
        </span>
        <span className="inline-flex items-center gap-1.5 text-brand">
          <span className="inline-block h-3.5 w-0 border-l-2 border-dashed border-brand" />
          Update versi aplikasi
        </span>
      </div>
    </div>
  );
}
