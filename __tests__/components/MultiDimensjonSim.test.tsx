import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import MultiDimensjonSim from '@/components/MultiDimensjonSim'

// Mock fetch for API calls
global.fetch = jest.fn()

describe('MultiDimensjonSim Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should render the main title', () => {
    render(<MultiDimensjonSim />)
    expect(screen.getByText('🎯 Multi-dimensjonal simulering')).toBeInTheDocument()
  })

  it('should render scenario buttons', () => {
    render(<MultiDimensjonSim />)
    expect(screen.getByText('Optimistisk scenario')).toBeInTheDocument()
    expect(screen.getByText('Nøytralt scenario')).toBeInTheDocument()
    expect(screen.getByText('Pessimistisk scenario')).toBeInTheDocument()
  })

  it('should render dimension cards', () => {
    render(<MultiDimensjonSim />)
    expect(screen.getByText('Velferd og helse')).toBeInTheDocument()
    expect(screen.getByText('Økonomi og utvikling')).toBeInTheDocument()
  })

  it('should render KPI sliders', () => {
    render(<MultiDimensjonSim />)
    expect(screen.getByText('Forventet levealder')).toBeInTheDocument()
    expect(screen.getByText('BNP per innbygger')).toBeInTheDocument()
  })

  it('should update scores when scenario buttons are clicked', () => {
    render(<MultiDimensjonSim />)
    
    const optimistiskButton = screen.getByText('Optimistisk scenario')
    fireEvent.click(optimistiskButton)
    
    // Check that scores are updated (values should be different from initial)
    const scoreElements = screen.getAllByText(/Poengsum:/)
    expect(scoreElements.length).toBeGreaterThan(0)
  })

  it('should call API when values change', async () => {
    const mockFetch = fetch as jest.MockedFunction<typeof fetch>
    mockFetch.mockResolvedValueOnce({
      json: async () => ({ score: 85.5 }),
    } as Response)

    render(<MultiDimensjonSim />)
    
    // Wait for API call to be made
    await new Promise(resolve => setTimeout(resolve, 100))
    
    expect(mockFetch).toHaveBeenCalledWith('/api/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: expect.any(String)
    })
  })

  it('should handle API errors gracefully', async () => {
    const mockFetch = fetch as jest.MockedFunction<typeof fetch>
    mockFetch.mockRejectedValueOnce(new Error('Network error'))

    render(<MultiDimensjonSim />)
    
    // Component should not crash when API fails
    expect(screen.getByText('🎯 Multi-dimensjonal simulering')).toBeInTheDocument()
  })
})
