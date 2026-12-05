'use server'

import { isPropertyRef } from '@/lib/properties'
import { deliverEnquiry } from '@/lib/enquiries'

export type EnquiryField = 'name' | 'email' | 'phone' | 'interest' | 'message'

export type EnquiryState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<EnquiryField, string>>
  values?: Record<EnquiryField, string>
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^[+()\d\s.-]{7,20}$/

function readField(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

export async function submitEnquiry(
  _previous: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  // Hidden field real visitors never fill in; bots usually do.
  if (readField(formData, 'website')) {
    return { status: 'success', message: 'Thank you. We will be in touch shortly.' }
  }

  const values: Record<EnquiryField, string> = {
    name: readField(formData, 'name'),
    email: readField(formData, 'email'),
    phone: readField(formData, 'phone'),
    interest: readField(formData, 'interest') || 'general',
    message: readField(formData, 'message'),
  }

  const errors: EnquiryState['errors'] = {}

  if (values.name.length < 2 || values.name.length > 100) {
    errors.name = 'Please enter your full name.'
  }
  if (!EMAIL_PATTERN.test(values.email) || values.email.length > 254) {
    errors.email = 'Please enter a valid email address.'
  }
  if (values.phone && !PHONE_PATTERN.test(values.phone)) {
    errors.phone = 'Please enter a valid phone number.'
  }
  if (values.interest !== 'general' && !isPropertyRef(values.interest)) {
    errors.interest = 'Please choose a property from the list.'
  }
  if (values.message.length < 10 || values.message.length > 2000) {
    errors.message = 'Please tell us a little more (10 to 2000 characters).'
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: 'error',
      message: 'Please fix the highlighted fields and try again.',
      errors,
      values,
    }
  }

  try {
    await deliverEnquiry(values)
  } catch {
    return {
      status: 'error',
      message: 'We could not send your enquiry. Please try again in a moment.',
      values,
    }
  }

  return {
    status: 'success',
    message: 'Thank you. A Squarify consultant will contact you within one business day.',
  }
}
