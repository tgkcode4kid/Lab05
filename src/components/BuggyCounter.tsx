import React, { useState } from "react";

export default function BuggyCounter() {
  const [count, setCount] = useState(0);
  if (count === 5) throw new Error("BuggyCounter crashed intentionally!");
  return (
    <div>
      <p>Current count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increase</button>
    </div>
  );
}
