export interface ContactValues {
  name: string;
  email: string;
  service: string;
  message: string;
}

export type ContactErrorKey = 'nameLength' | 'emailInvalid' | 'messageLength';

export type ContactFieldErrors = Partial<Record<'name' | 'email' | 'message', ContactErrorKey>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Mirrors the server rules in apps/api/src/contact/dto/create-contact.dto.ts. */
export function validateContact(values: ContactValues): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2 || name.length > 100 || /[\r\n]/.test(name)) {
    errors.name = 'nameLength';
  }
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'emailInvalid';
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = 'messageLength';
  }
  return errors;
}
