export const removeDuplicates = <T>(arr: T[]): T[] => {
  try {
    return Array.from(new Set(arr));
  } catch (error) {
    console.error('Remove duplicates error:', error);
    return arr;
  }
};

export const chunkArray = <T>(arr: T[], size: number): T[][] => {
  try {
    const result: T[][] = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size));
    }
    return result;
  } catch (error) {
    console.error('Chunk array error:', error);
    return [];
  }
};