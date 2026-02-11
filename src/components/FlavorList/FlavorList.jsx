import { useState } from "react";
import "./FlavorList.css";

const FlavorList = () => {
    const [flavorList, setFlavorList] = useState( { 0:{
      name: "Vanilla",
      isSoldOut: false,
      scoopsSelected: 0,
      scoopLimit: 10,
      showOnlyAvailable: true,
    },1:{
      name: "Chocolate",
      isSoldOut: false,
      scoopsSelected: 0,
      scoopLimit: 10,
      showOnlyAvailable: true,
    }, 2:{
      name: "grape",
      isSoldOut: false,
      scoopsSelected: 0,
      scoopLimit: 10,
      showOnlyAvailable: true,
    },}
  );
  return (
    <div>
      {[flavorList[0], flavorList[1], flavorList[2]].map((flavor) => (
        <div>
          {flavor.name} <br/>
          <div className="button" onClick={() => setFlavorList()}>-</div>{flavor.scoopsSelected}<div className="button">+</div> <br/>

          <br/><br/>
          
        </div>
      ))}
    </div>
  );
};

export default FlavorList;
