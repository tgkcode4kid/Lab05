import React from "react";

interface Props {
  current: string;
  setCurrent: (val: string) => void;
}

const items = [
  "Exercise13",
  "Exercise14",
  "Exercise15",
  "Exercise16",
  "Exercise17",
  "Exercise18",
  "Exercise19",
  "Homework1",
  "Homework2",
  "Homework3",
  "Homework4",
  "Homework5",
];

export default function ExerciseMenu({ current, setCurrent }: Props) {
  return (
    <nav style={{ padding: "10px", borderRight: "1px solid #ccc" }}>
      <h3>Menu</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((item) => (
          <li key={item}>
            <button
              style={{
                background: current === item ? "#007bff" : "#f3f4f6",
                color: current === item ? "white" : "black",
                border: "none",
                borderRadius: "6px",
                padding: "6px 10px",
                marginBottom: "6px",
                cursor: "pointer",
                width: "100%",
                textAlign: "left",
              }}
              onClick={() => setCurrent(item)}
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
