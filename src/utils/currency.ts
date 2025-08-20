export const formatCurrency = (amount: number, currency: string = 'USD', locale: string = 'en-US'): string => {
  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount);
  } catch (error) {
    console.error('Format currency error:', error);
    return '';
  }
};

export const convertCurrency = async (amount: number, fromCurrency: string, toCurrency: string): Promise<number> => {
  try {
    // test conversion rate for example purposes
    const conversionRate = 1.2; // Replace with real-time conversion rate API
    return amount * conversionRate;
  } catch (error) {
    console.error('Convert currency error:', error);
    return amount;
  }
};