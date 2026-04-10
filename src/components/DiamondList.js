import DiamondCard from "./DiamondCard";

const DiamondList = () => {
  const diamonds = [50, 100, 250, 500];

  return (
    <div className="grid">
      {diamonds.map((item, index) => (
        <DiamondCard key={index} amount={item} />
      ))}
    </div>
  );
};

export default DiamondList;
