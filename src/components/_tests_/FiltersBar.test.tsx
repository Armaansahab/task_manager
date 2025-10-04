import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import FiltersBar from '../FiltersBar'
import { useUiStore } from '../../store/uiStore'

vi.mock('../../store/uiStore')

describe('FiltersBar', () => {
  const mockStore = {
    search: '',
    statusFilter: 'All',
    sortBy: 'dueDate',
    sortDir: 'asc',
    setSearch: vi.fn(),
    setStatusFilter: vi.fn(),
    setSortBy: vi.fn(),
    setSortDir: vi.fn(),
  }

  beforeEach(() => {
    vi.mocked(useUiStore).mockReturnValue(mockStore)
  })
  
  it('renders all filter controls', () => {
    render(<FiltersBar />)
    
    expect(screen.getByPlaceholderText(/search by title/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/status/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/sort by/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/direction/i)).toBeInTheDocument()
  })

  it('updates search when typing', () => {
    render(<FiltersBar />)
    
    const searchInput = screen.getByPlaceholderText(/search by title/i)
    fireEvent.change(searchInput, { target: { value: 'test search' } })
    
    expect(mockStore.setSearch).toHaveBeenCalledWith('test search')
  })

  it('toggles sort direction when button clicked', () => {
    render(<FiltersBar />)
    
    const directionButton = screen.getByText('Asc')
    fireEvent.click(directionButton)
    
    expect(mockStore.setSortDir).toHaveBeenCalledWith('desc')
  })
})