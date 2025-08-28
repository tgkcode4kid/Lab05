import React, { useState } from "react";
import ReactDOM from "react-dom";

const modalRoot = document.getElementById("modal-root")!;

export default function PortalModalDemo() {
  const [open, setOpen] = useState(false);
  const modal = (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
      onClick={() => setOpen(false)}
    >
      <div style={{ background: "white", padding: 20, borderRadius: 8 }} onClick={(e) => e.stopPropagation()}>
        <h3>Portal Modal</h3>
        <p>This modal is rendered via React Portal</p>
        <button onClick={() => setOpen(false)}>Close</button>
      </div>
    </div>
  );

  return (
    <div>
      <button onClick={() => setOpen(true)}>Open Modal</button>
      {open && ReactDOM.createPortal(modal, modalRoot)}
    </div>
  );
}
