import { useContext } from "react";
import { CounterContext } from "../context/HitungContext";

const Navbar = () => {
  const { count } = useContext(CounterContext);

  return (
    <div className="navbar">
      <h2>🎮 GameTopUp</h2>
      <span>Total: {count} 💎</span>
    </div>
  );
};

export default Navbar;
