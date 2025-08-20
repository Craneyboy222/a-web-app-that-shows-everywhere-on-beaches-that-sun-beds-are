export const formatUserName = (firstName: string, lastName: string): string => {
  try {
    return `${firstName.trim()} ${lastName.trim()}`;
  } catch (error) {
    console.error('Format user name error:', error);
    return '';
  }
};

export const formatDate = (date: Date, locale: string = 'en-US'): string => {
  try {
    return new Intl.DateTimeFormat(locale).format(date);
  } catch (error) {
    console.error('Format date error:', error);
    return '';
  }
};