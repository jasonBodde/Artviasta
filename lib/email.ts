/** Email stub — replace with Resend/Nodemailer in production */
export async function sendEmail(options: {
  to: string;
  subject: string;
  html: string;
}): Promise<void> {
  if (process.env.NODE_ENV === "development") {
    console.log("[email]", options.to, options.subject);
  }
  // Future: integrate Resend, Nodemailer, etc.
}

export async function sendWorkshopConfirmation(
  email: string,
  workshopTitle: string,
  date: string
): Promise<void> {
  await sendEmail({
    to: email,
    subject: `Bevestiging inschrijving: ${workshopTitle}`,
    html: `<p>Bedankt voor je inschrijving voor <strong>${workshopTitle}</strong> op ${date}.</p><p>We nemen contact met je op voor verdere details.</p><p>— IH Studio</p>`,
  });
}

export async function sendOrderConfirmation(
  email: string,
  orderNumber: string,
  total: number
): Promise<void> {
  await sendEmail({
    to: email,
    subject: `Bestelling bevestiging ${orderNumber}`,
    html: `<p>Bedankt voor je bestelling <strong>${orderNumber}</strong>.</p><p>Totaal: €${total.toFixed(2)}</p><p>We nemen contact met je op over bezorging.</p><p>— IH Studio</p>`,
  });
}
