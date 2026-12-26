/** Currencies offered in invoice and settings forms. */
export const CURRENCIES = [
  { value: "USD", label: "USD - US Dollar" },
  { value: "PKR", label: "PKR - Pakistani Rupee" },
  { value: "INR", label: "INR - Indian Rupee" },
  { value: "EUR", label: "EUR - Euro" },
  { value: "GBP", label: "GBP - British Pound" },
  { value: "AED", label: "AED - UAE Dirham" },
  { value: "SAR", label: "SAR - Saudi Riyal" },
  { value: "CAD", label: "CAD - Canadian Dollar" },
  { value: "AUD", label: "AUD - Australian Dollar" },
];

/** The list plus `current`, so a saved currency outside it still shows. */
export function currencyOptions(current: string) {
  return CURRENCIES.some((c) => c.value === current)
    ? CURRENCIES
    : [...CURRENCIES, { value: current, label: current }];
}
