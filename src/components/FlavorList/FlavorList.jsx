import { useState } from "react";
import "./FlavorList.css";

const FlavorList = () => {
  const [flavorList, setFlavorList] = useState([
    { name: "Vanilla", isSoldOut: false, scoopsSelected: 0, scoopLimit: 10 },
    { name: "Chocolate", isSoldOut: false, scoopsSelected: 0, scoopLimit: 10 },
    { name: "Grape", isSoldOut: false, scoopsSelected: 0, scoopLimit: 10 },
  ]);

  const updateScoops = (index, delta) => {
    setFlavorList(prev =>
      prev.map((f, i) =>
        i === index
          ? { ...f, scoopsSelected: Math.max(0, Math.min(f.scoopLimit, f.scoopsSelected + delta)) }
          : f
      )
    );
  };

  return (
    <div className="flavorListContainer">
      {flavorList.map((flavor, index) => (
        <div className="flavorCard" key={flavor.name}>
          <h3>{flavor.name}</h3>
          <div className="controls">
            <div className="button" onClick={() => updateScoops(index, -1)}>-</div>
            <span className="scoopsCount">{flavor.scoopsSelected}</span>
            <div className="button" onClick={() => updateScoops(index, 1)}>+</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FlavorList;
