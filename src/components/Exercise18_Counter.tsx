import React, { useState } from "react";

export default function Exercise18_Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: 20 }}>
      <h2>Exercise 18 – Counter</h2>
      <p>Current count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
      <button onClick={() => setCount((c) => c - 1)} style={{ marginLeft: 10 }}>
        Decrement
      </button>
    </div>
  );
}
