import { useState } from "react";

import RadixCounter from "../components/RadixCounter";
import Value from "../components/Value";
import Adder from "../components/Adder";
import Timer from "../components/Timer";
import Temperatures from "../components/Temperature";

const Components = () => {
  const [counter, setCounter] = useState(0);

  return (
    <>
      <h2>Components Page</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr", 
          gridTemplateRows: "auto auto", 
          gap: "20px",
          alignItems: "start",
        }}
      >
        <div style={{ gridColumn: "1", gridRow: "1" }}>
          <Value name={"COUNTER"} value={counter} setValue={setCounter} />
        </div>

        <div style={{ gridColumn: "1", gridRow: "2" }}>
          <Timer />
        </div>

        <div style={{ gridColumn: "2", gridRow: "1 / span 2" }}>
          <Adder name={""} />
        </div>
      </div>

      <Temperatures />
    </>
  );
};

export default Components;
