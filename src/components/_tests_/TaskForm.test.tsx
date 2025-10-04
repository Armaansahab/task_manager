import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import TaskForm from '../TaskForm'

describe('TaskForm', () => {
  const mockOnSubmit = vi.fn()

  beforeEach(() => {
    mockOnSubmit.mockClear()
  })

  it('renders all form fields', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />)
    
    expect(screen.getByText('Title')).toBeInTheDocument()
    expect(screen.getByText('Description')).toBeInTheDocument()
    expect(screen.getByText('Due date')).toBeInTheDocument()
    expect(screen.getByText('Priority')).toBeInTheDocument()
    expect(screen.getByText('Status')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /save/i })).toBeInTheDocument()
  })

  it('shows validation errors for empty fields', async () => {
    const user = userEvent.setup()
    render(<TaskForm onSubmit={mockOnSubmit} />)
    
    const submitButton = screen.getByRole('button', { name: /save/i })
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText(/title is a required field/i)).toBeInTheDocument()
      expect(screen.getByText(/description is a required field/i)).toBeInTheDocument()
    })
  })
})