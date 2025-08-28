import React, { useState } from "react";
import ExerciseMenu from "./components/ExerciseMenu";
import DataLoader from "./components/Exercise13_DataLoader";
import TodoReducer from "./components/Exercise14_TodoReducer";
import OptimizedList from "./components/Exercise15_OptimizedList";
import { ErrorBoundary } from "./components/Exercise16_ErrorBoundary";
import BuggyCounter from "./components/BuggyCounter";
import PortalModalDemo from "./components/Exercise17_PortalModal";
import Exercise18_Counter from "./components/Exercise18_Counter";
import Exercise19_LoginForm from "./components/Exercise19_LoginForm";

export default function App() {
  const [current, setCurrent] = useState("Exercise13");

  const renderContent = () => {
    switch (current) {
      case "Exercise13":
        return (
          <DataLoader
            url="https://jsonplaceholder.typicode.com/posts/1"
            render={({ data, loading, error }) => (
              <div>
                {loading && <p>Loading...</p>}
                {error && <p style={{ color: "red" }}>Error: {error}</p>}
                {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
              </div>
            )}
          />
        );
      case "Exercise14":
        return <TodoReducer />;
      case "Exercise15":
        return <OptimizedList />;
      case "Exercise16":
        return (
          <ErrorBoundary>
            <BuggyCounter />
          </ErrorBoundary>
        );
      case "Exercise17":
        return <PortalModalDemo />;
      case "Exercise18":
        return <Exercise18_Counter />;
      case "Exercise19":
        return <Exercise19_LoginForm onSubmit={(e, p) => alert(`${e} / ${p}`)} />;
      default:
        return <p>Select something from the menu</p>;
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <ExerciseMenu current={current} setCurrent={setCurrent} />
      <main style={{ flex: 1, padding: 20 }}>
        <h1>{current}</h1>
        {renderContent()}
      </main>
    </div>
  );
}
