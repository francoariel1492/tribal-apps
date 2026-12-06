import type { ContactValues } from './validation';

export type SubmitOutcome =
  | { ok: true }
  | { ok: false; reason: 'validation' | 'unavailable' | 'network' };

/** Posts an inquiry to the API. Success is returned only when the server reports the message was sent. */
export async function submitContact(values: ContactValues): Promise<SubmitOutcome> {
  const body: Record<string, string> = {
    name: values.name.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
  };
  if (values.service) body.service = values.service;

  let response: Response;
  try {
    response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    return { ok: false, reason: 'network' };
  }

  if (response.status === 201) return { ok: true };
  if (response.status === 400) return { ok: false, reason: 'validation' };
  return { ok: false, reason: 'unavailable' };
}
