import { render, screen } from '@testing-library/react'
import Dashboard from './Dashboard'

describe('Dashboard component', () => {
  it('renders dashboard title', () => {
    render(<Dashboard />)
    expect(screen.getByRole('heading', { name: /dashboard/i })).toBeInTheDocument()
  })

  it('renders all placeholder statistic cards', () => {
    render(<Dashboard />)
    expect(screen.getByText('Total Events')).toBeInTheDocument()
    expect(screen.getByText('12')).toBeInTheDocument()

    expect(screen.getByText('Active Guests')).toBeInTheDocument()
    expect(screen.getByText('1,204')).toBeInTheDocument()

    expect(screen.getByText('Credentials Issued')).toBeInTheDocument()
    expect(screen.getByText('856')).toBeInTheDocument()

    expect(screen.getByText('Active Automations')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
  })
})
