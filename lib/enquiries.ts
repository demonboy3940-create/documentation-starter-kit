export type Enquiry = {
  name: string
  email: string
  phone: string
  interest: string
  message: string
}

// Single seam for where enquiries go. Swap the body for an email provider
// (e.g. Resend) or a database insert; the form and validation stay unchanged.
export async function deliverEnquiry(enquiry: Enquiry) {
  console.log('[squarify] New enquiry received', {
    interest: enquiry.interest,
    name: enquiry.name,
    email: enquiry.email,
    hasPhone: Boolean(enquiry.phone),
    messageLength: enquiry.message.length,
  })
}
