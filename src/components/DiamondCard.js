import { useContext } from "react";
import { CounterContext } from "../context/HitungContext";

const DiamondCard = ({ amount }) => {
  const { topUp } = useContext(CounterContext);

  return (
    <div className="card">
      <h3>{amount} Diamond</h3>
      <button onClick={() => topUp(amount)}>Beli</button>
    </div>
  );
};

export default DiamondCard;
