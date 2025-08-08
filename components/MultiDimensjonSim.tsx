import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

const allDimensions = [
  {
    id: "helse",
    name: "Velferd og helse",
    kpis: [
      { id: 1, name: "Forventet levealder", value: 82, weight: 7 },
      { id: 2, name: "Helsejustert levealder (HALE)", value: 76, weight: 7 },
      { id: 3, name: "Gap HALE-levealder", value: 6, weight: 6, inverse: true },
      { id: 4, name: "Fysisk aktivitetsnivå", value: 70, weight: 6 },
      { id: 5, name: "Kostholdskvalitet", value: 58, weight: 5 },
      { id: 6, name: "BMI-fordeling", value: 61, weight: 5 },
      { id: 7, name: "Psykisk helse (forekomst)", value: 64, weight: 6 },
      { id: 8, name: "Livstilfredshet", value: 72, weight: 5 }
    ]
  },
  {
    id: "okonomi",
    name: "Økonomi og utvikling",
    kpis: [
      { id: 9, name: "BNP per innbygger", value: 84, weight: 7 },
      { id: 10, name: "Sysselsetting", value: 78, weight: 6 },
      { id: 11, name: "Inntektsvekst husholdninger", value: 72, weight: 6 },
      { id: 12, name: "Inflasjon", value: 68, weight: 5, inverse: true },
      { id: 13, name: "Offentlig gjeld (% av BNP)", value: 60, weight: 6, inverse: true }
    ]
  }
];

const scenarios = [
  {
    id: "optimistisk",
    name: "Optimistisk scenario",
    values: [
      [86, 82, 4, 85, 76, 75, 80, 78],
      [90, 85, 78, 60, 50]
    ]
  },
  {
    id: "noytralt",
    name: "Nøytralt scenario",
    values: [
      [82, 76, 6, 70, 58, 61, 64, 72],
      [84, 78, 72, 68, 60]
    ]
  },
  {
    id: "pessimistisk",
    name: "Pessimistisk scenario",
    values: [
      [74, 68, 12, 40, 40, 52, 48, 60],
      [68, 64, 50, 85, 78]
    ]
  }
];

export default function MultiDimensjonSim() {
  const [modifiers, setModifiers] = useState(
    allDimensions.map(d => d.kpis.map(k => k.value))
  );
  const [predictedScore, setPredictedScore] = useState(null);

  const calculateScore = (kpis, values) => {
    const totalWeight = kpis.reduce((sum, k) => sum + k.weight, 0);
    const weightedSum = kpis.reduce((sum, k, i) => {
      const score = k.inverse ? 100 - values[i] : values[i];
      return sum + score * k.weight;
    }, 0);
    return weightedSum / totalWeight;
  };

  const applyScenario = (values) => {
    setModifiers(values);
  };

  useEffect(() => {
    const flatValues = modifiers.flat();
    fetch("/api/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ features: flatValues })
    })
      .then(res => res.json())
      .then(data => setPredictedScore(data.score))
      .catch(() => setPredictedScore(null));
  }, [modifiers]);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-bold">🎯 Multi-dimensjonal simulering</h1>

      <div className="flex gap-4 flex-wrap">
        {scenarios.map((s) => (
          <Button key={s.id} onClick={() => applyScenario(s.values)}>
            {s.name}
          </Button>
        ))}
      </div>

      {predictedScore !== null && (
        <div className="text-lg font-semibold">
          🔮 Predikert samlet score: <span className="text-blue-600">{predictedScore.toFixed(1)}</span> / 100
        </div>
      )}

      {allDimensions.map((dim, dimIndex) => (
        <Card key={dim.id}>
          <CardContent className="p-4 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">{dim.name}</h2>
              <div>
                Poengsum: <strong>{Math.round(calculateScore(dim.kpis, modifiers[dimIndex]))}</strong>/100
              </div>
            </div>
            <Progress value={calculateScore(dim.kpis, modifiers[dimIndex])} className="h-3" />

            {dim.kpis.map((kpi, i) => (
              <div key={kpi.id} className="py-2">
                <div className="flex justify-between">
                  <span>{kpi.name}</span>
                  <span>{modifiers[dimIndex][i]}</span>
                </div>
                <Slider
                  value={[modifiers[dimIndex][i]]}
                  min={0}
                  max={100}
                  step={1}
                  onValueChange={(val) => {
                    const updated = [...modifiers];
                    updated[dimIndex][i] = val[0];
                    setModifiers(updated);
                  }}
                />
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
