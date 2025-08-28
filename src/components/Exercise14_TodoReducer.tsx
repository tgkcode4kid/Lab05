import React, { useReducer, useState } from "react";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

type Action =
  | { type: "ADD_TODO"; text: string }
  | { type: "TOGGLE_TODO"; id: string }
  | { type: "REMOVE_TODO"; id: string };

function reducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case "ADD_TODO":
      return [...state, { id: crypto.randomUUID(), text: action.text, completed: false }];
    case "TOGGLE_TODO":
      return state.map((t) =>
        t.id === action.id ? { ...t, completed: !t.completed } : t
      );
    case "REMOVE_TODO":
      return state.filter((t) => t.id !== action.id);
    default:
      return state;
  }
}

export default function TodoReducer() {
  const [todos, dispatch] = useReducer(reducer, []);
  const [text, setText] = useState("");

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New todo" />
      <button
        onClick={() => {
          if (text.trim()) {
            dispatch({ type: "ADD_TODO", text });
            setText("");
          }
        }}
      >
        Add
      </button>
      <ul>
        {todos.map((t) => (
          <li key={t.id}>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => dispatch({ type: "TOGGLE_TODO", id: t.id })}
            />
            {t.text}
            <button onClick={() => dispatch({ type: "REMOVE_TODO", id: t.id })}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
