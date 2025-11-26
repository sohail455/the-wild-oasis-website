"use client";
import React, { useState } from "react";

function Counter() {
  const [counter, setCounter] = useState(0);
  return (
    <button onClick={() => setCounter((prev) => prev + 1)}>{counter}</button>
  );
}

export default Counter;
