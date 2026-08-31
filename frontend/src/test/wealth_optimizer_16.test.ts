import { describe, it, expect } from 'vitest';
import { categorize } from '@/finance_core/cashflowCategorization';
import { suggestRebalance } from '@/finance_core/rebalancingAdvisor';

describe('wealth optimizer 16', () => {
  it('categorizes groceries', () => {
    expect(categorize('Whole Foods Market')).toBe('groceries');
  });
  it('suggests rebalance', () => {
    const s = suggestRebalance({ stocks: 0.7, bonds: 0.3 }, { stocks: 0.6, bonds: 0.4 }, 100000);
    expect(s.length).toBe(2);
  });
});
