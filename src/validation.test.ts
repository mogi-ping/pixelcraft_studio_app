import { describe, expect, it } from 'vitest';
import { validateContact, type FormValues } from './validation';
const valid: FormValues = { name: 'Александр', email: 'alex@example.com', service: 'web', message: 'Нужен сайт для проекта', consent: true };
describe('validateContact', () => {
  it('accepts valid form data', () => { expect(validateContact(valid)).toEqual([]); });
  it('returns invalid field names', () => {
    expect(validateContact({ ...valid, name: 'A', email: 'wrong', service: '', message: 'short', consent: false })).toEqual(['name', 'email', 'service', 'message', 'consent']);
  });
});
