import React, { useEffect, useState, useMemo } from "react";
import {
  Card, DashboardPlots, FilterBar,
  TableScrollBox, Table, Thead, Tbody,
  AgencyName, Highlight, TrendCell
} from "./styles";
import TopBarPlot from "./TopBarPlot";
import AgencyPlot from "./AgencyPlot";

/**
 * main dashboard component for eCFR analytics.
 * fetches data from the backend API and displays key agency metrics and plots.
 */
export default function Dashboard() {
  // State for agency analytics, filter input, and sort option
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState("");
  const [sortKey, setSortKey] = useState("ecfr_count");

  // on mount, fetch all analytics from the Flask backend
  useEffect(() => {
    fetch("/api/analysis")
      .then(res => res.json())
      .then(setData);
  }, []);

  // filter and sort data on-the-fly for user input
  const filtered = useMemo(() =>
    data
      .filter(a => !filter || a.name.toLowerCase().includes(filter.toLowerCase()))
      .sort((a, b) => (b[sortKey] || 0) - (a[sortKey] || 0)),
    [data, filter, sortKey]
  );

  return (
    <Card>
      <h2 style={{
        marginBottom: 8,
        fontWeight: 700,
        color: "#2251b8",
        letterSpacing: "-0.01em"
      }}>
        Agency Dashboard
      </h2>

      {/* Top metrics plots: section count, amendments, CFR references */}
      <DashboardPlots>
        <TopBarPlot
          data={data}
          metric="ecfr_count"
          label="Agencies by eCFR Section Count"
          color="#1976d2"
        />
        <TopBarPlot
          data={data}
          metric="amendment_count"
          label="Agencies by Total Amendments"
          color="#2ca9d1"
        />
        <TopBarPlot
          data={data}
          metric="cfr_ref_count"
          label="Agencies by CFR Reference Count"
          color="#4287f5"
        />
      </DashboardPlots>

      {/* Controls for filtering and sorting */}
      <FilterBar>
        <input
          placeholder="Filter agency name…"
          value={filter}
          onChange={e => setFilter(e.target.value)}
        />
        <label>Sort by:</label>
        <select value={sortKey} onChange={e => setSortKey(e.target.value)}>
          <option value="ecfr_count">Section Count</option>
          <option value="amendment_count">Total Amendments</option>
          <option value="cfr_ref_count">CFR Reference Count</option>
          <option value="name">Name (A-Z)</option>
        </select>
      </FilterBar>

      {/* Main metrics table */}
      <TableScrollBox>
        <Table>
          <Thead>
            <tr>
              <th>Agency Name</th>
              <th>eCFR Section Count</th>
              <th>Total Amendments</th>
              <th>CFR Ref Count</th>
              <th>Checksum</th>
              <th>Yearly Amendments Trend</th>
            </tr>
          </Thead>
          <Tbody>
            {filtered.map((a, i) => (
              <tr key={a.name}>
                <AgencyName>{a.name}</AgencyName>
                <td style={{textAlign: "center"}}>{a.ecfr_count}</td>
                <td style={{textAlign: "center"}}>
                  <Highlight>{a.amendment_count}</Highlight>
                </td>
                <td style={{textAlign: "center"}}>{a.cfr_ref_count}</td>
                <td style={{fontFamily: "monospace"}}>{a.checksum}</td>
                <TrendCell>
                  <AgencyPlot agency={a} />
                </TrendCell>
              </tr>
            ))}
          </Tbody>
        </Table>
      </TableScrollBox>
    </Card>
  );
}
