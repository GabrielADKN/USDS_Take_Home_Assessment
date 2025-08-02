import React from "react";
import Dashboard from "./components/Dashboard";
import styled from "styled-components";

const AppContainer = styled.div`
  min-height: 100vh;
  background: #f6f8fc;
`;

const GradientBanner = styled.div`
  background: linear-gradient(90deg, #2251b8 60%, #87a9e9 100%);
  padding: 26px 0 20px 0;
  color: #fff;
  text-align: center;
  font-size: 2.25rem;
  font-weight: 700;
  box-shadow: 0 6px 36px #2251b822;
  margin-bottom: 24px;
`;

export default function App() {
  return (
    <AppContainer>
      <GradientBanner>
        eCFR Federal Regulations Analyzer
      </GradientBanner>
      <Dashboard />
    </AppContainer>
  );
}
