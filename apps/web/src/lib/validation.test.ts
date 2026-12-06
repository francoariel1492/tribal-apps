import { describe, expect, it } from 'vitest';
import { validateContact } from './validation';

const valid = {
  name: 'Ana',
  email: 'ana@example.com',
  service: '',
  message: 'We need a booking page for our studio.',
};

describe('validateContact', () => {
  it('accepts a complete inquiry', () => {
    expect(validateContact(valid)).toEqual({});
  });

  it('flags short names, malformed emails, and short messages', () => {
    expect(validateContact({ ...valid, name: ' A ', email: 'ana@', message: 'short' })).toEqual({
      name: 'nameLength',
      email: 'emailInvalid',
      message: 'messageLength',
    });
  });

  it('trims whitespace before checking the message length', () => {
    expect(validateContact({ ...valid, message: '          ' })).toEqual({
      message: 'messageLength',
    });
  });
});
