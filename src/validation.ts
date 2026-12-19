export interface FormValues { name: string; email: string; service: string; message: string; consent: boolean; }
export function validateContact(values: FormValues): string[] {
  const errors: string[] = [];
  if (values.name.trim().length < 2 || values.name.trim().length > 60) errors.push('name');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.push('email');
  if (!values.service) errors.push('service');
  if (values.message.trim().length < 10 || values.message.trim().length > 1500) errors.push('message');
  if (!values.consent) errors.push('consent');
  return errors;
}
