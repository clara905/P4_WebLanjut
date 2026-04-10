import { useContext } from "react";
import { CounterContext } from "../context/HitungContext";

const HistoryList = () => {
  const { history } = useContext(CounterContext);

  return (
    <div className="history">
      <h3>Riwayat Transaksi</h3>
      <ul>
        {history.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default HistoryList;
