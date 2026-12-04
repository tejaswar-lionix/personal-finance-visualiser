export function suggestRebalance(
  actual: Record<string, number>, target: Record<string, number>, total: number
) {
  const suggestions: {asset: string, delta: number, action: 'buy'|'sell'}[] = [];
  for (const asset of Object.keys(target)) {
    const diff = (target[asset] - actual[asset]) * total;
    if (Math.abs(diff) > 500) {
      suggestions.push({ asset, delta: Math.abs(diff), action: diff > 0 ? 'buy' : 'sell' });
    }
  }
  return suggestions;
}
