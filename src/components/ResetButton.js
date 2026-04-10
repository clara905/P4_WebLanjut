import { useContext } from "react";
import { CounterContext } from "../context/HitungContext";

const ResetButton = () => {
  const { reset } = useContext(CounterContext);

  return (
    <button className="reset" onClick={reset}>
      Reset Semua
    </button>
  );
};

export default ResetButton;
