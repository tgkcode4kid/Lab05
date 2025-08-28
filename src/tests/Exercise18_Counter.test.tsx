import { render, screen, fireEvent } from '@testing-library/react'
import { test } from '@vitest/runner'
import React from 'react'
import { expect } from 'vitest'

export function Counter() {
  const [count, setCount] = React.useState(0)
  return (
    <div>
      <p>Count: <span aria-label="count">{count}</span></p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
      <button onClick={() => setCount(c => c - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}

test('Counter works', () => {
  render(<Counter />)
  fireEvent.click(screen.getByText('Increment'))
  expect(screen.getByLabelText('count')).toHaveTextContent('1')
})
