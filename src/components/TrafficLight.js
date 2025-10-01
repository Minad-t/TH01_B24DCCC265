import React, { useState, useEffect } from "react";

function TrafficLight() {
  const [light, setLight] = useState("red");

  const nextLight = () => {
    if (light === "red") setLight("green");
    else if (light === "green") setLight("yellow");
    else setLight("red");
  };

  useEffect(() => {
    const timer = setInterval(nextLight, 2000);
    return () => clearInterval(timer);
  });

  return (
    <div style={{ marginBottom: "40px" }}>
      <h2>Bài 2: Đèn giao thông</h2>
      <div
        style={{
          width: "50px",
          height: "50px",
          borderRadius: "50%",
          background: light === "red" ? "red" : "gray",
          marginBottom: "10px",
        }}
      ></div>
      <div
        style={{
          width: "50px",
          height: "50px",
          borderRadius: "50%",
          background: light === "yellow" ? "yellow" : "gray",
          marginBottom: "10px",
        }}
      ></div>
      <div
        style={{
          width: "50px",
          height: "50px",
          borderRadius: "50%",
          background: light === "green" ? "green" : "gray",
        }}
      ></div>
      <button onClick={nextLight} style={{ marginTop: "10px" }}>
        Chuyển đèn
      </button>
    </div>
  );
}

export default TrafficLight;
