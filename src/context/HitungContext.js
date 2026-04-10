import React, { createContext, useState } from "react";

export const CounterContext = createContext();

export const CounterProvider = ({ children }) => {
  const [count, setCount] = useState(0); // total diamond
  const [history, setHistory] = useState([]);

  const handleTopUp = (amount) => {
    const newTotal = count + amount;
    setCount(newTotal);
    setHistory([...history, `Top Up ${amount} Diamond`]);
  };

  const handleReset = () => {
    setCount(0);
    setHistory([]);
  };

  return (
    <CounterContext.Provider
      value={{
        count,
        topUp: handleTopUp,
        history,
        reset: handleReset,
      }}
    >
      {children}
    </CounterContext.Provider>
  );
};
