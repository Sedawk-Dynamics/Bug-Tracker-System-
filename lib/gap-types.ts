// Gap types from the admin gap register, stored on each item as `sourceType`.
export const gapTypes = ['Error/Bug', 'Missing', 'Partially developed', 'Coming soon', 'Developed (Have)', 'Unknown'];

export const gapTypeClass: Record<string, string> = {
  'Error/Bug': 'bug',
  'Missing': 'missing',
  'Partially developed': 'partial',
  'Coming soon': 'soon',
  'Developed (Have)': 'have',
  'Unknown': 'unknown',
};
