# Fraud Interop Demo

Three independent React apps demonstrating cross-application interoperability for fraud workflows.

## Apps

| App | Port | Role |
|-----|------|------|
| **Epic** | 4243 | Fraud Case Manager — lists cases, analyst selects one |
| **Titan** | 4244 | Return Dashboard — auto-loads return data for selected account |
| **Ovation** | 4245 | Customer Profile — auto-loads customer details for selected case |

## How It Works

1. Analyst selects a case in **Epic**
2. Epic broadcasts a `CASE_SELECTED` event with `{ caseId, customerId, accountNumber }`
3. **Titan** receives the event → loads return/risk data for that account
4. **Ovation** receives the event → loads full customer profile

Currently uses **BroadcastChannel** (built-in browser API) for cross-tab communication.
The interop.io engineer will replace this with io.Connect Desktop streams.

## Quick Start

### Mac / Linux
```bash
chmod +x start-all.sh
./start-all.sh
```

### Manual (3 terminals)
```bash
# Terminal 1
cd epic-app && npm install && npm run dev

# Terminal 2
cd titan-app && npm install && npm run dev

# Terminal 3
cd ovation-app && npm install && npm run dev
```

Then open all three in the **same browser**:
- http://localhost:4243 — Epic
- http://localhost:4244 — Titan
- http://localhost:4245 — Ovation

> ⚠️ All three tabs must be in the same browser for BroadcastChannel to work.

## Events

| Event | Publisher | Subscribers | Payload |
|-------|-----------|-------------|---------|
| `CASE_SELECTED` | Epic | Titan, Ovation | `{ caseId, customerId, accountNumber }` |
| `REQUEST_OPEN_APP` | Epic | Ovation | `{ targetApp, context }` |
| `DATA_UPDATED` | Titan | Epic, Ovation | `{ accountNumber, newReturnCount }` |

## Structure

```
fraud-interop-demo/
├── epic-app/          # Port 4243
│   └── src/
│       ├── EpicApp.tsx
│       ├── services/interop.ts    ← wire io.Connect here
│       └── data/mockData.ts
├── titan-app/         # Port 4244
│   └── src/
│       ├── TitanApp.tsx
│       ├── services/interop.ts
│       └── data/mockData.ts
├── ovation-app/       # Port 4245
│   └── src/
│       ├── OvationApp.tsx
│       ├── services/interop.ts
│       └── data/mockData.ts
└── start-all.sh
```

## For the Interop Engineer

All cross-app communication is isolated in `src/services/interop.ts` in each app.
The `InteropService` class has two methods to replace:

- `broadcast(type, payload)` — currently posts to BroadcastChannel
- `setupChannels()` — currently listens on BroadcastChannel

Replace these with `io.interop.createStream()` / `io.interop.subscribe()` calls.
The event types, payload shapes, and stream names (`interop.CASE_SELECTED` etc.) are already defined.
