export function simulateRetirement(
  initial: number, annualSave: number, years: number,
  meanReturn: number, volatility: number, paths = 10000
) {
  const results: number[][] = [];
  for (let p=0; p<paths; p++) {
    let v = initial;
    const path: number[] = [v];
    for (let y=0; y<years; y++) {
      const r = meanReturn + volatility * (Math.random()*2-1);
      v = v * (1+r) + annualSave;
      path.push(v);
    }
    results.push(path);
  }
  // compute p10/p50/p90 per year
  return results;
}
