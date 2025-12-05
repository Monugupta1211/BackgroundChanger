import React, { useState } from "react";

const BgChanger = () => {
  let [color, setColor] = useState("OLIVE");
  return ( 
    <div
      className="w-screen h-screen  flex items-center justify-center"
      style={{ backgroundColor: color }}
    >
      <div className="bg-white p-4 flex flex-wrap rounded-2xl mt-120 gap-4">
        
       
          <button onClick={() => setColor("red")} >Red</button>
          <button onClick={() => setColor("yellow")}>Yellow</button>
          <button onClick={() => setColor("Purple")} className="bg-purple-700">
            Purple
          </button>
          <button onClick={() => setColor("green")}>Green</button>
          <button onClick={() => setColor("orange")}>Orange</button>
          <button onClick={() => setColor("#FF6EC7")}>Pink</button>
          <button onClick={() => setColor("blue")}>Blue</button>
        
      </div>
    </div>
  );
};

export default BgChanger;
