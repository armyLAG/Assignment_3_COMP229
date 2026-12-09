import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Services from './services'

describe('Services Page', () => {
  it('displays the services offered', () => {
    render(<Services />)

    expect(screen.getByRole('heading', { name: 'Services' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Web Development' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Programming' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Database Development' })).toBeInTheDocument()
  })
})