import React, { useState } from 'react'

export default function BuggyCounter() {
  const [count, setCount] = useState(0)

  if (count === 5) {
    // deliberately trigger error to test ErrorBoundary
    throw new Error('BuggyCounter crashed at 5!')
  }

  return (
    <div>
      <p>Buggy Counter: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
    </div>
  )
}

export const Card: React.FC<React.PropsWithChildren<{ title?: string }>> = ({ title, children }) => (
  <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: 16, marginBottom: 12 }}>
    {title && <h3 style={{ marginTop: 0 }}>{title}</h3>}
    {children}
  </div>
)

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = (props) => (
  <button {...props} style={{ padding: '6px 12px', borderRadius: 8, cursor: 'pointer' }} />
)

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input {...props} style={{ padding: '6px 12px', borderRadius: 8, border: '1px solid #ccc' }} />
)


