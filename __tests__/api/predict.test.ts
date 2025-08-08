import { NextRequest } from 'next/server'
import { POST } from '@/app/api/predict/route'

describe('API /api/predict', () => {
  it('should return a valid score for valid input', async () => {
    const mockRequest = new NextRequest('http://localhost:3000/api/predict', {
      method: 'POST',
      body: JSON.stringify({ features: [80, 75, 70, 85] })
    })

    const response = await POST(mockRequest)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data).toHaveProperty('score')
    expect(data).toHaveProperty('message')
    expect(typeof data.score).toBe('number')
    expect(data.score).toBeGreaterThanOrEqual(0)
    expect(data.score).toBeLessThanOrEqual(100)
  })

  it('should handle empty features array', async () => {
    const mockRequest = new NextRequest('http://localhost:3000/api/predict', {
      method: 'POST',
      body: JSON.stringify({ features: [] })
    })

    const response = await POST(mockRequest)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data).toHaveProperty('score')
    expect(isNaN(data.score)).toBe(false)
  })

  it('should handle invalid JSON', async () => {
    const mockRequest = new NextRequest('http://localhost:3000/api/predict', {
      method: 'POST',
      body: 'invalid json'
    })

    const response = await POST(mockRequest)
    const data = await response.json()

    expect(response.status).toBe(500)
    expect(data).toHaveProperty('error')
  })

  it('should handle missing features', async () => {
    const mockRequest = new NextRequest('http://localhost:3000/api/predict', {
      method: 'POST',
      body: JSON.stringify({})
    })

    const response = await POST(mockRequest)
    const data = await response.json()

    expect(response.status).toBe(500)
    expect(data).toHaveProperty('error')
  })
})
