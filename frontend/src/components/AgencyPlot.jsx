import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import styled from "styled-components";

const Small = styled.div`
  color: #888;
  font-size: 13px;
  margin-top: 4px;
  font-style: italic;
`;

// Mini bar plot for per-agency yearly amendments (in table)
export default function AgencyPlot({ agency }) {
  const chartData = Object.entries(agency.amendments_per_year || {}).map(
    ([year, count]) => ({ year, count: +count })
  );
  chartData.sort((a, b) => +a.year - +b.year);
  if (!chartData.length) return <Small>No trend data</Small>;
  return (
    <div style={{ minWidth: 140, width: "80%", maxWidth: 220, height: 56 }}>
      <ResponsiveContainer width="100%" height={56}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="2 2" vertical={false} />
          <XAxis dataKey="year" fontSize={10} />
          <YAxis fontSize={9} allowDecimals={false} width={22} />
          <Tooltip />
          <Bar dataKey="count" fill="#1976d2" radius={3} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
