export interface WealthPoint {
  date: string; // ISO
  netWorth: number;
  liquid: number;
  equities: number;
  realEstate: number;
  liabilities: number;
}

export interface Allocation {
  asset: string;
  percent: number;
  amount: number;
}

export function isValidPoint(p: WealthPoint): boolean {
  return p.netWorth === p.liquid + p.equities + p.realEstate - p.liabilities;
}
