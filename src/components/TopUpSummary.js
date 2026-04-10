import { useContext } from "react";
import { CounterContext } from "../context/HitungContext";

const TopUpSummary = () => {
  const { count } = useContext(CounterContext);

  return (
    <div className="summary">
      <h2>Total Diamond Kamu</h2>
      <h1>{count} 💎</h1>
    </div>
  );
};

export default TopUpSummary;
