import React from "react";
import { CounterProvider } from "./context/HitungContext";

import Navbar from "./components/Navbar";
import GameBanner from "./components/GameBanner";
import TopUpSummary from "./components/TopUpSummary";
import DiamondList from "./components/DiamondList";
import HistoryList from "./components/HistoryList";
import ResetButton from "./components/ResetButton";

function App() {
  return (
    <CounterProvider>
      <Navbar />
      <GameBanner />
      <TopUpSummary />
      <DiamondList />
      <HistoryList />
      <ResetButton />
    </CounterProvider>
  );
}

export default App;
