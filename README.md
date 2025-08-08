# NasjonKPI - Multi-dimensjonal simulering

Dette er en React/Next.js-applikasjon for å simulere og analysere KPIer (Nøkkelprestasjonsindikatorer) for nasjonal utvikling.

## Funksjonalitet

- **Multi-dimensjonal simulering**: Simuler KPIer innenfor ulike dimensjoner som helse og økonomi
- **Interaktive slidere**: Juster verdier for hver KPI og se endringer i sanntid
- **Scenario-basert simulering**: Velg mellom optimistiske, nøytrale og pessimistiske scenarier
- **Prediktiv analyse**: Få predikerte samlede scores basert på input-verdier

## Teknologier

- **Next.js 14** - React-framework
- **TypeScript** - Type-sikker JavaScript
- **Tailwind CSS** - Utility-first CSS-framework
- **shadcn/ui** - Komponentbibliotek
- **Radix UI** - Tilgjengelige UI-primitiver

## Kom i gang

### Forutsetninger

- Node.js 18+ 
- npm eller yarn

### Installasjon

1. Klon prosjektet:
```bash
git clone <repository-url>
cd NasjonKPI
```

2. Installer avhengigheter:
```bash
npm install
```

3. Start utviklingsserveren:
```bash
npm run dev
```

4. Åpne [http://localhost:3001](http://localhost:3001) i nettleseren (eller port som vises i terminalen)

5. Kjør tester:
```bash
npm test
```

## Prosjektstruktur

```
NasjonKPI/
├── app/                  # Next.js app directory
│   ├── api/              # API-endepunkter
│   ├── globals.css       # Global CSS
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Hovedsiden
├── components/           # React-komponenter
│   ├── ui/               # shadcn/ui komponenter
│   └── MultiDimensjonSim.tsx
├── lib/                  # Utility-funksjoner
└── package.json          # Prosjektavhengigheter
```

## Bruk

1. **Velg scenario**: Klikk på en av scenario-knappene (Optimistisk, Nøytralt, Pessimistisk)
2. **Juster verdier**: Bruk slidere for å endre individuelle KPI-verdier
3. **Se resultater**: Observer hvordan endringer påvirker samlet score og dimensjonspoengsummer

## API

- `POST /api/predict` - Predikerer samlet score basert på KPI-verdier

## Testing

Prosjektet inkluderer enhetstester for:
- API-endepunkter (`__tests__/api/`)
- React-komponenter (`__tests__/components/`)

Kjør tester med:
```bash
npm test
```

## Lisens

MIT
