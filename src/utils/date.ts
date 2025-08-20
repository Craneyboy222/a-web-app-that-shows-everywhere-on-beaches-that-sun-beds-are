export const getCurrentDate = (): Date => new Date();

export const addDays = (date: Date, days: number): Date => {
  try {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  } catch (error) {
    console.error('Add days error:', error);
    return date;
  }
};

export const subtractDays = (date: Date, days: number): Date => {
  try {
    const result = new Date(date);
    result.setDate(result.getDate() - days);
    return result;
  } catch (error) {
    console.error('Subtract days error:', error);
    return date;
  }
};