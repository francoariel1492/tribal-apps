export interface SmtpSettings {
  host: string;
  port: number;
  secure: boolean;
  user?: string;
  pass?: string;
  from: string;
  to: string;
}

/** Returns null when required settings are missing or invalid, so the endpoint can report it as unconfigured. */
export function readSmtpSettings(get: (key: string) => string | undefined): SmtpSettings | null {
  const host = get('SMTP_HOST');
  const from = get('CONTACT_FROM_EMAIL');
  const to = get('CONTACT_TO_EMAIL');
  if (!host || !from || !to) {
    return null;
  }

  const port = Number(get('SMTP_PORT') ?? '587');
  if (!Number.isInteger(port) || port <= 0) {
    return null;
  }

  return {
    host,
    port,
    secure: get('SMTP_SECURE') === 'true',
    user: get('SMTP_USER') || undefined,
    pass: get('SMTP_PASS') || undefined,
    from,
    to,
  };
}
