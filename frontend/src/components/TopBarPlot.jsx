import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { PlotCard, PlotTitle } from "./styles";

/**
 * TopBarPlot
 * Reusable horizontal bar chart for dashboard metrics.
 * - Fits all agencies into available width.
 * - Thins X-axis labels as number of agencies increases.
 * - Full agency name and value shown on hover.
 */
export default function TopBarPlot({ data, metric, label, color }) {
  // Sort data descending by selected metric
  const sorted = [...data].sort((a, b) => (b[metric] || 0) - (a[metric] || 0));
  const n = sorted.length;

  // Show only every Nth agency label depending on agency count
  let labelStep = 1;
  if (n > 40) labelStep = 4;
  if (n > 80) labelStep = 8;
  if (n > 160) labelStep = 12;
  if (n > 240) labelStep = 16;

  // Calculate bar width to always fit all agencies
  const barSize = Math.max(2, Math.min(24, Math.floor(90 / n * 18)));

  // State for optional bar highlight on hover
  const [hoverIndex, setHoverIndex] = React.useState(null);

  // Tooltip for full agency name/value on hover
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const name = payload[0].payload.name;
      return (
        <div style={{
          background: "#fff",
          border: "1px solid #bbb",
          borderRadius: 8,
          padding: 8,
          boxShadow: "0 1px 7px #bbb"
        }}>
          <b style={{ color: "#2251b8" }}>{name}</b><br />
          <span>{payload[0].value}</span>
        </div>
      );
    }
    return null;
  };

  return (
    <PlotCard>
      <PlotTitle>{label}</PlotTitle>
      <ResponsiveContainer width="100%" height={190}>
        <BarChart
          data={sorted}
          layout="horizontal"
          margin={{ left: 8, right: 8, bottom: 40 }}
          barSize={barSize}
          onMouseLeave={() => setHoverIndex(null)}
        >
          <CartesianGrid strokeDasharray="2 2" vertical={false} />
          <XAxis
            dataKey="name"
            interval={0}
            // Render every Nth agency name, truncated and rotated for readability
            tick={({ x, y, payload, index }) => {
              if (index % labelStep !== 0) return null;
              const name = payload.value;
              const short = name.length > 9 ? name.slice(0, 8) + "…" : name;
              return (
                <g transform={`translate(${x},${y + 10})`}>
                  <title>{name}</title>
                  <text x={0} y={0} textAnchor="end" fill="#333" fontSize={9} transform="rotate(-40)">
                    {short}
                  </text>
                </g>
              );
            }}
            height={48}
            fontSize={9}
            dy={9}
          />
          <YAxis fontSize={10} allowDecimals={false} width={30} />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey={metric}
            fill={color}
            radius={[5, 5, 0, 0]}
            onMouseOver={(_, idx) => setHoverIndex(idx)}
            // Optional but cool: highlight bar on hover
            {...(hoverIndex !== null && {
              style: d => d.index === hoverIndex
                ? { filter: 'brightness(1.4)', stroke: '#2251b8', strokeWidth: 2 }
                : undefined
            })}
          />
        </BarChart>
      </ResponsiveContainer>
      <div style={{ fontSize: 12, color: "#567", marginTop: 4 }}>
        <span style={{ opacity: 0.85 }}>Hover any bar for full agency name.</span>
      </div>
    </PlotCard>
  );
}
