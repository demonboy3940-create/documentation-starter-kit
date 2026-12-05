'use client'

import { useActionState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { submitEnquiry, type EnquiryField, type EnquiryState } from '@/app/actions'
import { properties } from '@/lib/properties'

const initialState: EnquiryState = { status: 'idle' }

const fieldClass =
  'w-full border border-border bg-card px-3 py-2.5 text-base placeholder:text-muted-foreground aria-invalid:border-destructive'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-destructive">
      {message}
    </p>
  )
}

export function ContactForm({ defaultProperty }: { defaultProperty?: string }) {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState)

  if (state.status === 'success') {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-3 border border-primary bg-card p-8"
      >
        <CheckCircle2 className="size-8 text-primary" aria-hidden="true" />
        <h3 className="font-heading text-2xl font-bold">Enquiry sent</h3>
        <p className="text-pretty leading-relaxed text-muted-foreground">{state.message}</p>
      </div>
    )
  }

  const errors = state.errors ?? {}
  const value = (field: EnquiryField, fallback = '') => state.values?.[field] ?? fallback

  return (
    <form action={formAction} noValidate className="flex flex-col gap-5 border border-border bg-card p-6 sm:p-8">
      {state.status === 'error' && state.message ? (
        <p role="alert" className="border border-destructive px-3 py-2 text-sm font-medium text-destructive">
          {state.message}
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            defaultValue={value('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={fieldClass}
          />
          <FieldError id="name-error" message={errors.name} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={value('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={fieldClass}
          />
          <FieldError id="email-error" message={errors.email} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">
            Phone <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={value('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            className={fieldClass}
          />
          <FieldError id="phone-error" message={errors.phone} />
        </div>
        <div>
          <label htmlFor="interest" className="mb-1.5 block text-sm font-semibold">
            I am enquiring about
          </label>
          <select
            id="interest"
            name="interest"
            defaultValue={value('interest', defaultProperty ?? 'general')}
            aria-invalid={Boolean(errors.interest)}
            aria-describedby={errors.interest ? 'interest-error' : undefined}
            className={fieldClass}
          >
            <option value="general">General enquiry</option>
            {properties.map((property) => (
              <option key={property.ref} value={property.ref}>
                {property.ref} / {property.title}
              </option>
            ))}
          </select>
          <FieldError id="interest-error" message={errors.interest} />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          maxLength={2000}
          defaultValue={value('message')}
          placeholder="Tell us what you are looking for, your budget and when you would like to view."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={fieldClass}
        />
        <FieldError id="message-error" message={errors.message} />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60 sm:self-start"
      >
        {pending ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
        {pending ? 'Sending...' : 'Send enquiry'}
      </button>
    </form>
  )
}
