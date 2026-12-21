export const metadata = { title: "Privacy Policy" };

const SECTIONS = [
  ["Information we collect", "When you create an account we collect your name, email address, phone number (optional), profile image (optional) and the role you choose — patient or doctor/operator. If you sign in with Google we receive your name, email address and profile picture from Google. When you book a consultation we store the doctor, date, time, consultation mode and any symptoms or visit notes you provide, together with your prescriptions and payment transaction references."],
  ["How we use your information", "We use your information to create and secure your account, let patients discover specialists and book confirmed slots, process consultation payments and issue receipts, let doctors manage schedules and write prescriptions, and to operate required platform features such as appointment reminders saved in your dashboard, reviews, saved specialists and support tickets."],
  ["Payment information", "Payments are processed by our payment provider (Stripe). Card details are entered on the provider's secure page and are not stored on our servers. We keep only the transaction reference, amount, status and timestamps needed to confirm your booking and provide receipts."],
  ["Sharing", "Your appointment details, including your name and the symptoms you share, are shown to the doctor you book with. We use service providers for hosting, database storage, Google sign-in, image hosting (ImgBB) and payments, and we share only the information those services need to operate. We do not sell your personal information."],
  ["Cookies and local storage", "We use a login token (stored locally and in an httpOnly cookie) to keep you signed in, and a theme preference stored in your browser. Disabling storage in your browser may sign you out or reset your theme choice."],
  ["Your choices", "You can update your name, phone, bio and profile photo at any time from Profile Settings. For access, correction or deletion requests, contact us through the Contact page and we will help you with your account data."],
  ["Security", "Passwords are stored hashed, access is controlled by role-based permissions, and payment confirmation is verified server-side with the payment provider before a slot is locked. No online service can guarantee absolute security, so please keep your password private."],
  ["Medical disclaimer", "CareSync connects patients with independent medical specialists. Information on this platform, including the AI Health Assistant, is general guidance only and does not replace professional medical advice, diagnosis or treatment. In an emergency, call 999 or go to the nearest hospital."],
];

export default function Page() {
  return (
    <div className="container-x max-w-3xl py-12">
      <h1 className="text-4xl md:text-5xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted">Last updated: 22 December 2026</p>
      <div className="card mt-8 space-y-7 p-6 md:p-8">
        <p className="text-muted">This policy explains what information CareSync collects, how we use it, and the choices you have. By creating an account or booking through CareSync, you agree to this policy.</p>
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
