export const capitalizeFirstLetter = (str: string): string => {
  try {
    return str.charAt(0).toUpperCase() + str.slice(1);
  } catch (error) {
    console.error('Capitalize first letter error:', error);
    return str;
  }
};

export const toLowerCase = (str: string): string => {
  try {
    return str.toLowerCase();
  } catch (error) {
    console.error('To lower case error:', error);
    return str;
  }
};