import nodemailer from "nodemailer";

type BookingEmailDetails = {
  reference: string;
  tourTitle: string;
  customerName: string;
  customerEmail: string;
  phone: string;
  country: string;
  departureDate: string;
  tourType: "SHARED" | "PRIVATE";
  adults: number;
  children: number;
  infants: number;
  currency: string;
  totalAmount: number;
  specialRequests?: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function sendBookingNotification(details: BookingEmailDetails) {
  const recipients = (process.env.BOOKING_NOTIFICATION_EMAILS || process.env.ADMIN_EMAIL || "")
    .split(",")
    .map((recipient) => recipient.trim())
    .filter(Boolean);
  const emailServer = process.env.EMAIL_SERVER?.trim();
  if (recipients.length === 0) {
    console.error("Booking notification email not sent: no booking notification recipient is configured.");
    return;
  }
  if (!emailServer) {
    console.error("Booking notification email not sent: EMAIL_SERVER is not configured.");
    return;
  }

  const transporter = nodemailer.createTransport(emailServer);
  const safeRequests = escapeHtml(details.specialRequests || "None");
  const text = [
    "New booking request",
    "",
    `Reference: ${details.reference}`,
    `Tour: ${details.tourTitle}`,
    `Departure date: ${details.departureDate}`,
    `Tour type: ${details.tourType}`,
    `Guests: ${details.adults} adult(s), ${details.children} child(ren), ${details.infants} infant(s)`,
    `Total: ${details.currency} ${details.totalAmount.toFixed(2)}`,
    "",
    `Customer: ${details.customerName}`,
    `Email: ${details.customerEmail}`,
    `Phone: ${details.phone}`,
    `Country: ${details.country}`,
    `Special requests: ${details.specialRequests || "None"}`,
  ].join("\n");

  await transporter.sendMail({
    from: process.env.EMAIL_FROM?.trim() || recipients[0],
    to: recipients,
    subject: `New booking request ${details.reference} - ${details.tourTitle}`,
    text,
    html: `
      <h2>New booking request</h2>
      <p><strong>Reference:</strong> ${escapeHtml(details.reference)}</p>
      <p><strong>Tour:</strong> ${escapeHtml(details.tourTitle)}</p>
      <p><strong>Departure date:</strong> ${escapeHtml(details.departureDate)}</p>
      <p><strong>Tour type:</strong> ${escapeHtml(details.tourType)}</p>
      <p><strong>Guests:</strong> ${details.adults} adult(s), ${details.children} child(ren), ${details.infants} infant(s)</p>
      <p><strong>Total:</strong> ${escapeHtml(details.currency)} ${details.totalAmount.toFixed(2)}</p>
      <h3>Customer details</h3>
      <p><strong>Name:</strong> ${escapeHtml(details.customerName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(details.customerEmail)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(details.phone)}</p>
      <p><strong>Country:</strong> ${escapeHtml(details.country)}</p>
      <p><strong>Special requests:</strong> ${safeRequests}</p>
    `,
  });
}
