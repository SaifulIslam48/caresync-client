export const metadata = { title: "Terms of Service" };

const SECTIONS = [
  ["1. About CareSync", "CareSync is a telehealth booking platform that connects patients with verified medical specialists and clinics for in-person and online consultations. CareSync itself does not provide medical treatment; consultations are provided by the independent specialists you book."],
  ["2. Your account", "You must provide accurate information when registering and keep your password confidential. You are responsible for activity that happens while signed in to your account. Patient accounts may book consultations; doctor/operator accounts must provide accurate professional details, including their medical registration number, and are listed only after admin verification."],
  ["3. Appointments and cancellations", "A slot is held for a short time while you complete payment and is guaranteed only after successful payment confirmation. Pending appointments can be cancelled from your dashboard, which releases the slot and cancels any unpaid payment attempt. Rescheduling is done by cancelling and booking a new slot."],
  ["4. Payments and fees", "Consultation fees are shown before booking and are collected securely through our payment provider (Stripe). Card details are entered on the provider's page. After successful payment you can download a PDF receipt from your payment history. If a payment succeeds but the slot was taken by another patient first, that payment is marked for refund and our team will contact you."],
  ["5. Medical care and prescriptions", "Diagnosis, treatment and prescriptions are the responsibility of your consulting doctor. Prescriptions and consultation notes issued by your doctor are shared with you in your dashboard. Always follow your doctor's instructions and seek urgent care in person for emergency symptoms."],
  ["6. AI Health Assistant", "The AI assistant provides general triage guidance and suggests a suitable department; it does not diagnose conditions or prescribe medicine and does not replace professional medical advice. In an emergency, call 999 or go to the nearest hospital immediately."],
  ["7. Acceptable use", "You agree not to misuse the platform, impersonate others, interfere with other users' appointments, or submit false professional credentials. Admins may suspend accounts that violate these terms or contain inaccurate credentials."],
  ["8. Availability and changes", "We aim to keep the platform available and accurate, but features, fees and these terms may change. Continued use after updated terms are posted means you accept the updated terms. Questions about these terms can be sent through the Contact page."],
];

export default function Page() {
  return (
    <div className="container-x max-w-3xl py-12">
      <h1 className="text-4xl md:text-5xl">Terms of Service</h1>
      <p className="mt-3 text-sm text-muted">Last updated: 22 December 2026</p>
      <div className="card mt-8 space-y-7 p-6 md:p-8">
        <p className="text-muted">Welcome to CareSync. These terms govern your use of the CareSync website and booking platform. Please read them before booking a consultation.</p>
        {SECTIONS.map(([title, body]) => (
          <section key={title}>
            <h2 className="!font-sans text-lg font-bold">{title}</h2>
            <p className="mt-2 leading-relaxed text-muted">{body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
