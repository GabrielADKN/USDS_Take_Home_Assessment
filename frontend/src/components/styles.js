import styled from "styled-components";

export const Card = styled.div`
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 2px 12px rgba(30, 60, 180, 0.12), 0 1.5px 5px rgba(0,0,0,0.03);
  margin: 18px 0 30px 0;
  padding: 28px 30px 18px 30px;
`;

export const PlotCard = styled.div`
  background: #f7faff;
  border-radius: 16px;
  box-shadow: 0 1.5px 7px #9dbcf344;
  padding: 12px 14px 10px 8px;
  margin-bottom: 10px;
  min-width: 320px;
  max-width: 100vw;
  width: 100%;
`;

export const PlotTitle = styled.div`
  font-weight: 700;
  color: #2251b8;
  font-size: 1.07rem;
  margin-bottom: 2px;
  letter-spacing: -0.01em;
`;

export const DashboardPlots = styled.div`
  display: flex;
  flex-direction: row;
  gap: 12px;
  margin-bottom: 12px;
  justify-content: flex-start;
  flex-wrap: wrap;
`;

export const FilterBar = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 14px;
  input, select {
    font-size: 16px;
    border-radius: 6px;
    border: 1.2px solid #b2bccc;
    padding: 7px 10px;
    outline: none;
    margin-right: 12px;
    background: #f6f8fc;
    transition: border .15s;
    &:focus { border-color: #2251b8; }
  }
  label {
    margin-right: 6px;
    font-weight: 500;
    color: #2b3750;
  }
`;

export const TableScrollBox = styled.div`
  width: 100%;
  max-width: 100vw;
  max-height: 500px;
  overflow-x: auto;
  overflow-y: auto;
  border-radius: 12px;
  box-shadow: 0 1px 6px #2251b82a;
  margin-top: 16px;
`;

export const Table = styled.table`
  width: 100%;
  min-width: 1250px;
  border-collapse: separate;
  border-spacing: 0;
  background: #f9fbfe;
  border-radius: 12px;
  font-size: 16px;
`;

export const Thead = styled.thead`
  position: sticky;
  top: 0;
  background: #2251b8;
  color: white;
  z-index: 2;
  th {
    font-weight: 700;
    padding: 14px 8px;
    text-align: left;
    letter-spacing: 0.03em;
    position: sticky;
    top: 0;
    background: #2251b8;
    z-index: 3;
  }
`;

export const Tbody = styled.tbody`
  td {
    padding: 18px 12px;
    font-size: 16px;
    border-bottom: 1px solid #edf1f9;
    vertical-align: top;
  }
  tr:last-child td { border-bottom: none; }
`;

export const AgencyName = styled.td`
  font-weight: 600;
  color: #143675;
  min-width: 230px;
  max-width: 340px;
  white-space: normal;
  word-break: break-word;
`;

export const Highlight = styled.span`
  color: #2251b8;
  font-weight: 700;
`;

export const TrendCell = styled.td`
  min-width: 220px;
  max-width: 350px;
  background: #f6f8fc;
`;
