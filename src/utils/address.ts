/* Address utilities */

export function formatAddress(address: { street: string; city: string; state: string; zip: string }): string {
  return `${address.street}, ${address.city}, ${address.state} ${address.zip}`;
}

export function validateZipCode(zip: string): boolean {
  const regex = /^\d{5}(-\d{4})?$/;
  return regex.test(zip);
}