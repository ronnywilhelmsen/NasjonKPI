import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { features } = await request.json()
    
    // Simuler en prediksjon basert på input-verdiene
    // Dette er en enkel mock-implementasjon
    const averageScore = features.reduce((sum: number, val: number) => sum + val, 0) / features.length
    
    // Legg til litt variasjon basert på verdiene
    const variation = Math.random() * 10 - 5 // -5 til +5
    const predictedScore = Math.max(0, Math.min(100, averageScore + variation))
    
    return NextResponse.json({ 
      score: predictedScore,
      message: "Prediksjon basert på input-verdier"
    })
  } catch (error) {
    return NextResponse.json(
      { error: "Kunne ikke behandle forespørselen" },
      { status: 500 }
    )
  }
}
