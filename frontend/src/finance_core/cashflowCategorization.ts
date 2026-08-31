export type Category = 'groceries'|'rent'|'utilities'|'dining'|'transport'|'salary'|'other';

const rules: Record<Category, RegExp[]> = {
  groceries: [/whole foods/i, /walmart/i, /aldi/i],
  rent: [/rent/i, /zillow/i],
  utilities: [/electric/i, /water/i, /internet/i],
  dining: [/starbucks/i, /restaurant/i],
  transport: [/uber/i, /lyft/i, /fuel/i],
  salary: [/payroll/i, /salary/i],
  other: []
};

export function categorize(description: string): Category {
  for (const [cat, regexes] of Object.entries(rules)) {
    if (regexes.some(r => r.test(description))) return cat as Category;
  }
  return 'other';
}
