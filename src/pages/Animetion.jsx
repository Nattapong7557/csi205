import { useEffect, useState, useRef } from "react";
import "./animetion.css";
import wood from "/img/wood.jpeg";
import basketball from "/img/basketball.png";
import football from "/img/football.png";
import volleyball from "/img/volleyball.png";
import cartoon from "/img/cartoon.png";
import human from "/img/human.png";

export default function App() {
  const fieldRef = useRef(null);
  const ballRef = useRef(null);

  const [running, setRunning] = useState(false);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [vx, setVx] = useState(5);
  const [vy, setVy] = useState(5);
  const [goRight, setGoRight] = useState(true);
  const [goDown, setGoDown] = useState(true);
  const [lastSelected, setLastSelected] = useState("none");
  const [imgName, setImgName] = useState("");

  const fieldWidth = 650;
  const fieldHeight = 400;
  const ballDiameter = 100;
  const maxX = fieldWidth - ballDiameter;
  const maxY = fieldHeight - ballDiameter;

  // อัปเดตตำแหน่งบอลเมื่อทำงาน
  useEffect(() => {
    const interval = setInterval(() => {
      if (running) {
        setX((prevX) => {
          let newX = goRight ? prevX + vx : prevX - vx;
          if (newX >= maxX) {
            setGoRight(false);
            newX = maxX;
          } else if (newX <= 0) {
            setGoRight(true);
            newX = 0;
          }
          return newX;
        });
        setY((prevY) => {
          let newY = goDown ? prevY + vy : prevY - vy;
          if (newY >= maxY) {
            setGoDown(false);
            newY = maxY;
          } else if (newY <= 0) {
            setGoDown(true);
            newY = 0;
          }
          return newY;
        });
      }
    }, 25);
    return () => clearInterval(interval);
  }, [running, goRight, goDown, vx, vy]);

  const toggleRun = () => setRunning((r) => !r);

  const handleNone = () => {
    setImgName("");
    setLastSelected("none");
  };

  const handleSelect = (name) => {
    setImgName(name.toLowerCase());
    setLastSelected(name.toLowerCase());
  };

  // จัดการรูปภาพให้ตรงกับชื่อ
  const imageMap = {
    basketball,
    football,
    volleyball,
    cartoon,
    human,
  };

  const ballStyle = {
    left: `${x}px`,
    top: `${y}px`,
    width: `${ballDiameter}px`,
    height: `${ballDiameter}px`,
    position: "absolute", // ✅ ให้บอลอยู่ในตำแหน่งที่ขยับได้จริง
    borderRadius: "50%",
    backgroundColor: imgName ? "transparent" : "lightblue",
    backgroundImage: imgName ? `url(${imageMap[imgName]})` : "",
    backgroundSize: "contain",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    transition: "all 0.02s linear",
  };

  return (
    <div className="anim-container d-flex flex-column align-items-center">
      <div
        id="field"
        ref={fieldRef}
        className="anim-field position-relative border"
        style={{
          width: `${fieldWidth}px`,
          height: `${fieldHeight}px`,
          backgroundImage: `url(${wood})`,
          backgroundSize: "cover",
          overflow: "hidden",
        }}
      >
        <div id="ball" ref={ballRef} style={ballStyle}></div>
      </div>

      <div className="anim-control d-flex justify-content-between mt-3 gap-2">
        <button
          id="run"
          className={`btn ${running ? "btn-warning" : "btn-success"}`}
          onClick={toggleRun}
        >
          <i className={`bi ${running ? "bi-pause" : "bi-play"}`}></i>&nbsp;
          {running ? "PAUSE" : "RUN"}
        </button>

        <div className="d-flex flex-wrap gap-2">
          <button
            className={`btn ${
              lastSelected === "none" ? "btn-secondary" : "btn-outline-secondary"
            }`}
            onClick={handleNone}
          >
            None
          </button>

          {["Basketball", "Football", "Volleyball", "Human", "Cartoon"].map((name) => (
            <button
              key={name}
              className={`btn ${
                lastSelected === name.toLowerCase()
                  ? "btn-primary"
                  : "btn-outline-primary"
              }`}
              onClick={() => handleSelect(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
