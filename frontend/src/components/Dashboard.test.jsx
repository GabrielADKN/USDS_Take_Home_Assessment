import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import Dashboard from "./Dashboard";

// Mock fetch for Dashboard
beforeAll(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve([
        {
          name: "Test Agency",
          ecfr_count: 12,
          amendment_count: 3,
          amendments_per_year: { "2022": 1, "2023": 2 },
          cfr_ref_count: 2,
          checksum: "abc123",
        },
        {
          name: "Another Agency",
          ecfr_count: 50,
          amendment_count: 10,
          amendments_per_year: { "2021": 7, "2022": 3 },
          cfr_ref_count: 4,
          checksum: "def456",
        },
      ]),
    })
  );
});

afterAll(() => {
  global.fetch.mockRestore();
});

describe("Dashboard", () => {
  it("renders agency table rows", async () => {
    render(<Dashboard />);
    await waitFor(() => {
      expect(screen.getByText(/Test Agency/)).toBeInTheDocument();
      expect(screen.getByText(/Another Agency/)).toBeInTheDocument();
    });
  });

  it("filters agencies by name", async () => {
    render(<Dashboard />);
    await waitFor(() => screen.getByPlaceholderText(/Filter agency name/i));
    fireEvent.change(screen.getByPlaceholderText(/Filter agency name/i), { target: { value: "Another" } });
    expect(screen.getByText(/Another Agency/)).toBeInTheDocument();
    expect(screen.queryByText(/Test Agency/)).toBeNull();
  });

  it("sorts agencies by Section Count", async () => {
    render(<Dashboard />);
    await waitFor(() => screen.getByText(/Test Agency/));
    fireEvent.change(screen.getByLabelText(/Sort by/i), { target: { value: "ecfr_count" } });
    const rows = screen.getAllByRole("row");
    expect(rows[1]).toHaveTextContent("Another Agency"); // Because it has more ecfr_count
  });

  it("renders mini plot and tooltip", async () => {
    render(<Dashboard />);
    await waitFor(() => screen.getByText(/Test Agency/));
    // Look for SVG/BarChart presence by label or text
    const chartLabels = screen.getAllByText(/Agencies by eCFR Section Count/i);
    expect(chartLabels.length).toBeGreaterThan(0);
  });
});
