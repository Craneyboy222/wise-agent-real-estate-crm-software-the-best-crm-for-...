export function formatEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function formatPhoneNumber(phone: string): string {
  return phone.replace(/[^0-9]/g, '');
}

export function formatName(name: string): string {
  return name.trim().replace(/\s+/g, ' ');
}