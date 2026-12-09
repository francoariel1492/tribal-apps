import { useId, useRef, useState, type SyntheticEvent } from 'react';
import { type SiteCopy, type ServiceValue } from '../content/copy';
import { submitContact, type SubmitOutcome } from '../lib/contact-api';
import { validateContact, type ContactErrorKey, type ContactFieldErrors } from '../lib/validation';

type FieldName = 'name' | 'email' | 'message';
type Status = 'idle' | 'sending' | 'success' | 'error';

interface FormValues {
  name: string;
  email: string;
  service: '' | ServiceValue;
  message: string;
}

const EMPTY: FormValues = { name: '', email: '', service: '', message: '' };
const FIELD_ORDER: FieldName[] = ['name', 'email', 'message'];

export function Contact({ t }: { t: SiteCopy }) {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const refs = { name: nameRef, email: emailRef, message: messageRef };
  const id = useId();
  const sending = status === 'sending';

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (status === 'success') setStatus('idle');
    if (errors.name || errors.email || errors.message) {
      setErrors(validateContact(next));
    }
  }

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const found = validateContact(values);
    setErrors(found);
    setServerError(false);
    const firstInvalid = FIELD_ORDER.find((field) => found[field]);
    if (firstInvalid) {
      refs[firstInvalid].current?.focus();
      return;
    }

    setStatus('sending');
    const outcome: SubmitOutcome = await submitContact(values);
    if (outcome.ok) {
      setValues(EMPTY);
      setErrors({});
      setStatus('success');
      return;
    }
    setStatus('error');
    setServerError(outcome.reason === 'validation');
  }

  function errorText(field: FieldName): string | undefined {
    const key: ContactErrorKey | undefined = errors[field];
    return key ? t.contact.errors[key] : undefined;
  }

  const inputId = (field: string) => `${id}-${field}`;
  const describedBy = (field: FieldName) => (errors[field] ? `${inputId(field)}-error` : undefined);

  return (
    <section id="contact" className="scroll-mt-20 px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-12">
        <div className="text-center md:col-span-5 md:text-left">
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h2 className="section-title mt-4">{t.contact.title}</h2>
          <p className="mx-auto mt-6 max-w-md leading-relaxed text-muted md:mx-0">{t.contact.intro}</p>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <form
            noValidate
            onSubmit={(event) => {
              void handleSubmit(event);
            }}
            className="grid gap-6 text-center md:text-left"
            aria-busy={sending}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor={inputId('name')} className="mb-2 block text-sm font-medium">
                  {t.contact.name}
                </label>
                <input
                  ref={nameRef}
                  id={inputId('name')}
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => {
                    update('name', e.target.value);
                  }}
                  disabled={sending}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={describedBy('name')}
                  className="field text-left"
                />
                <FieldError id={`${inputId('name')}-error`} message={errorText('name')} />
              </div>
              <div>
                <label htmlFor={inputId('email')} className="mb-2 block text-sm font-medium">
                  {t.contact.email}
                </label>
                <input
                  ref={emailRef}
                  id={inputId('email')}
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={values.email}
                  onChange={(e) => {
                    update('email', e.target.value);
                  }}
                  disabled={sending}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={describedBy('email')}
                  className="field text-left"
                />
                <FieldError id={`${inputId('email')}-error`} message={errorText('email')} />
              </div>
            </div>

            <div>
              <label htmlFor={inputId('service')} className="mb-2 block text-sm font-medium">
                {t.contact.service}
              </label>
              <select
                id={inputId('service')}
                name="service"
                value={values.service}
                onChange={(e) => {
                  update('service', e.target.value as FormValues['service']);
                }}
                disabled={sending}
                className="field text-left"
              >
                <option value="">{t.contact.servicePlaceholder}</option>
                {t.contact.serviceOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={inputId('message')} className="mb-2 block text-sm font-medium">
                {t.contact.message}
              </label>
              <textarea
                ref={messageRef}
                id={inputId('message')}
                name="message"
                rows={6}
                value={values.message}
                onChange={(e) => {
                  update('message', e.target.value);
                }}
                disabled={sending}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={describedBy('message')}
                className="field min-h-36 resize-y text-left"
              />
              <FieldError id={`${inputId('message')}-error`} message={errorText('message')} />
            </div>

            <div className="flex flex-col items-center gap-4 md:flex-row md:items-center">
              <button type="submit" className="btn-primary" disabled={sending}>
                {sending ? t.contact.sending : t.contact.submit}
              </button>
              <div role="status" aria-live="polite" className="text-sm">
                {status === 'success' && (
                  <p className="font-medium text-accent">
                    <span className="block">{t.contact.successTitle}</span>
                    <span className="block text-muted">{t.contact.successBody}</span>
                  </p>
                )}
              </div>
            </div>

            {status === 'error' && (
              <div role="alert" className="rounded-2xl border border-coral p-5">
                <p className="font-medium text-ink">{t.contact.errorTitle}</p>
                <p className="mt-1 text-sm text-muted">
                  {serverError ? t.contact.errors.server : t.contact.errorBody}
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-ink">
      <span aria-hidden="true" className="mr-1 text-coral">
        ●
      </span>
      {message}
    </p>
  );
}
