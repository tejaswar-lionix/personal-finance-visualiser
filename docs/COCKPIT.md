# Wealth Intelligence Cockpit

## Pipeline
```mermaid
graph TD
  CSV --> Parser --> Categorizer --> Telemetry --> Visualizer
  Parser --> Actuarial
  Actuarial --> MonteCarlo
```

## Kernels
- 1050 Python actuarial modules (`backend/app/finance_core/wealth_module_*.py`)
- 1050 TS telemetry modules (`frontend/src/finance_core/wealth_telemetry_*.ts`)

## Telemetry
Net worth computed as liquid + equities + realEstate - liabilities per day.
