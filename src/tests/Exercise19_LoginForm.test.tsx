import { render, screen, fireEvent } from '@testing-library/react'
import { test } from '@vitest/runner'
import React from 'react'
import { expect } from 'vitest'
import { vi } from 'vitest'


export function LoginForm({ onSubmit }: { onSubmit: (email: string, password: string) => void }) {
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const valid = email.includes('@') && password.length >= 6
  return (
    <form onSubmit={e => { e.preventDefault(); if (valid) onSubmit(email, password) }}>
      <input aria-label="email" value={email} onChange={e => setEmail(e.target.value)} />
      <input aria-label="password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button disabled={!valid}>Login</button>
    </form>
  )
}

test('LoginForm validates', () => {
  const onSubmit = vi.fn()
  render(<LoginForm onSubmit={onSubmit} />)
  fireEvent.change(screen.getByLabelText('email'), { target: { value: 'a@b.com' } })
  fireEvent.change(screen.getByLabelText('password'), { target: { value: '123456' } })
  fireEvent.click(screen.getByText('Login'))
  expect(onSubmit).toHaveBeenCalledWith('a@b.com', '123456')
})
