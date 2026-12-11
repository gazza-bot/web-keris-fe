export function SentimentTrendChart() {
  return (
    <div className="flex flex-col gap-3 rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-[18px] font-medium leading-[1.45] text-text-primary">
          Tren sentimen
        </h3>
        <span className="text-[12px] font-normal leading-[1.45] text-text-secondary">
          Per 6 hari · 2.000 review / periode
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 680 190"
          className="h-[190px] w-full min-w-[480px]"
          role="img"
          aria-label="Grafik tren sentimen per 6 hari"
        >
          {/* Grid lines */}
          <line x1="35" y1="20" x2="665" y2="20" stroke="#E6E9ED" strokeWidth="1" />
          <line x1="35" y1="90" x2="665" y2="90" stroke="#E6E9ED" strokeWidth="1" />
          <line x1="35" y1="160" x2="665" y2="160" stroke="#E6E9ED" strokeWidth="1" />

          {/* Y axis labels */}
          <text x="0" y="24" fill="#66717E" fontSize="11">
            60%
          </text>
          <text x="0" y="94" fill="#66717E" fontSize="11">
            30%
          </text>
          <text x="8" y="164" fill="#66717E" fontSize="11">
            0%
          </text>

          {/* X axis labels */}
          <text x="35" y="180" fill="#66717E" fontSize="10">
            1–6 Nov
          </text>
          <text x="190" y="180" fill="#66717E" fontSize="10">
            7–12
          </text>
          <text x="345" y="180" fill="#66717E" fontSize="10">
            13–18
          </text>
          <text x="500" y="180" fill="#66717E" fontSize="10">
            19–24
          </text>
          <text x="620" y="180" fill="#66717E" fontSize="10">
            25–30
          </text>

          {/* Positive area */}
          <polygon
            points="35,40 195,35 350,30 505,36 665,32 665,160 35,160"
            fill="#197352"
            fillOpacity="0.08"
          />

          {/* Positive line */}
          <polyline
            fill="none"
            stroke="#197352"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points="35,40 195,35 350,30 505,36 665,32"
          />

          {/* Negative line */}
          <polyline
            fill="none"
            stroke="#B93A43"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points="35,92 195,98 350,90 505,96 665,94"
          />

          {/* Neutral line */}
          <polyline
            fill="none"
            stroke="#66717E"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points="35,134 195,134 350,134 505,134 665,134"
          />

          {/* Mixed line */}
          <polyline
            fill="none"
            stroke="#7256A8"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points="35,144 195,144 350,144 505,144 665,144"
          />
        </svg>
      </div>

      <div className="flex flex-wrap items-center gap-4 text-[13px] font-normal leading-[1.45]">
        <span className="text-success">Positif</span>
        <span className="text-danger">Negatif</span>
        <span className="text-text-secondary">Netral</span>
        <span className="text-purple">Campuran</span>
      </div>
    </div>
  );
}
