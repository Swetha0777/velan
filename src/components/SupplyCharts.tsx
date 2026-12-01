"use client";

import React, { useState } from "react";

const MONTHLY_DATA = [
  { month: "Jul", fresh: 42, dried: 24 },
  { month: "Aug", fresh: 51, dried: 31 },
  { month: "Sep", fresh: 48, dried: 38 },
  { month: "Oct", fresh: 64, dried: 45 },
  { month: "Nov", fresh: 72, dried: 56 },
  { month: "Dec", fresh: 84, dried: 68 },
];

const CATEGORY_MIX = [
  { name: "Dried & Processed", pct: 34, color: "bg-brand-500" },
  { name: "Vegetables", pct: 26, color: "bg-brand-600" },
  { name: "Spices", pct: 18, color: "bg-sun-400" },
  { name: "Greens", pct: 12, color: "bg-brand-700" },
  { name: "Fruits", pct: 10, color: "bg-sun-500" },
];

export function SupplyCharts() {
  const [hoveredIdx, setHoveredIdx] = useState<number>(5);

  const width = 520;
  const height = 190;
  const padX = 28;
  const padY = 20;
  const maxVal = 100;

  const toPoint = (idx: number, val: number) => {
    const x =
      padX + (idx / (MONTHLY_DATA.length - 1)) * (width - padX * 2);
    const y =
      height - padY - (val / maxVal) * (height - padY * 2);
    return { x, y };
  };

  const freshPoints = MONTHLY_DATA.map((d, i) => toPoint(i, d.fresh));
  const driedPoints = MONTHLY_DATA.map((d, i) => toPoint(i, d.dried));

  const toLinePath = (pts: { x: number; y: number }[]) =>
    pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  const toAreaPath = (pts: { x: number; y: number }[]) => {
    const first = pts[0];
    const last = pts[pts.length - 1];
    return `${toLinePath(pts)} L ${last.x} ${height - padY} L ${first.x} ${
      height - padY
    } Z`;
  };

  const active = MONTHLY_DATA[hoveredIdx] ?? MONTHLY_DATA[5];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Area Chart */}
      <div className="rounded-[1.25rem] border border-[#E5EAE6] bg-white p-5 shadow-[0_4px_20px_rgb(20_40_25_/_0.06)] sm:p-6 lg:col-span-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Enquiry Volume Trend
            </p>
            <h2 className="mt-1 text-lg font-extrabold text-ink-900">
              Fresh Produce vs. Dried Powders
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-ink-900">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-500" />
              Fresh ({active.fresh})
            </span>
            <span className="inline-flex items-center gap-1.5 text-ink-600">
              <span className="h-2.5 w-2.5 rounded-full bg-sun-400" />
              Dried ({active.dried})
            </span>
          </div>
        </div>

        <div className="mt-4 overflow-hidden">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-48 w-full"
            role="img"
            aria-label="Monthly enquiry volume area chart"
          >
            <defs>
              <linearGradient id="freshArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3DAE49" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#3DAE49" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="driedArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFC83D" stopOpacity="0.30" />
                <stop offset="100%" stopColor="#FFC83D" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Horizontal grid lines */}
            {[25, 50, 75, 100].map((v) => {
              const y = height - padY - (v / maxVal) * (height - padY * 2);
              return (
                <line
                  key={v}
                  x1={padX}
                  x2={width - padX}
                  y1={y}
                  y2={y}
                  stroke="#E5EAE6"
                  strokeDasharray="4 4"
                />
              );
            })}

            {/* Area fills */}
            <path d={toAreaPath(freshPoints)} fill="url(#freshArea)" />
            <path d={toAreaPath(driedPoints)} fill="url(#driedArea)" />

            {/* Lines */}
            <path
              d={toLinePath(freshPoints)}
              fill="none"
              stroke="#3DAE49"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d={toLinePath(driedPoints)}
              fill="none"
              stroke="#F5B301"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Interactive Points & X-axis labels */}
            {MONTHLY_DATA.map((d, i) => {
              const fp = freshPoints[i];
              const dp = driedPoints[i];
              const isSelected = i === hoveredIdx;
              return (
                <g
                  key={d.month}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(i)}
                  onClick={() => setHoveredIdx(i)}
                >
                  <rect
                    x={fp.x - 24}
                    y={0}
                    width={48}
                    height={height}
                    fill="transparent"
                  />
                  {isSelected && (
                    <line
                      x1={fp.x}
                      x2={fp.x}
                      y1={padY}
                      y2={height - padY}
                      stroke="#D8F1DB"
                      strokeWidth="2"
                    />
                  )}
                  <circle
                    cx={fp.x}
                    cy={fp.y}
                    r={isSelected ? 6 : 4}
                    fill="#3DAE49"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <circle
                    cx={dp.x}
                    cy={dp.y}
                    r={isSelected ? 5 : 3.5}
                    fill="#F5B301"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <text
                    x={fp.x}
                    y={height - 4}
                    textAnchor="middle"
                    className="fill-[#5B6560] text-[11px] font-semibold"
                  >
                    {d.month}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Category Distribution Bar Chart */}
      <div className="rounded-[1.25rem] border border-[#E5EAE6] bg-white p-5 shadow-[0_4px_20px_rgb(20_40_25_/_0.06)] sm:p-6 lg:col-span-5">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
          Category Demand
        </p>
        <h2 className="mt-1 text-lg font-extrabold text-ink-900">
          Enquiry Share by Line
        </h2>

        <div className="mt-6 space-y-4">
          {CATEGORY_MIX.map((cat) => (
            <div key={cat.name}>
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-ink-900">{cat.name}</span>
                <span className="text-ink-600">{cat.pct}%</span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-page">
                <div
                  className={`h-full rounded-full ${cat.color} transition-all duration-500`}
                  style={{ width: `${cat.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
