/**
 * Represents an address.
 */
export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
}

/**
 * Represents a phone number.
 */
export interface PhoneNumber {
  countryCode: string;
  number: string;
}

/**
 * Represents a calendar event.
 */
export interface CalendarEvent {
  eventId: number;
  title: string;
  startDate: Date;
  endDate: Date;
}