export type KpiDefinition = {
  id: number
  name: string
  value: number
  weight: number
  inverse?: boolean
}

export type DimensionDefinition = {
  id: string
  name: string
  kpis: KpiDefinition[]
}

export type ScenarioDefinition = {
  id: string
  name: string
  values: number[][]
}

export type DimensionScore = {
  dimensionId: string
  dimensionName: string
  score: number
  totalWeight: number
}

export type AggregateScore = {
  score: number
  dimensions: DimensionScore[]
}
