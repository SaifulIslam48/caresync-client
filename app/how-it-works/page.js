import Link from "next/link";
import { CalendarCheck, CreditCard, Search, Video } from "lucide-react";
import { PageHead } from "@/components/ui";
export const metadata = { title: "How It Works" };

const STEPS = [
  [Search, "Find a doctor", "Search by specialty, condition, city or fee. Every specialist is reviewed and verified by our admin team before they are listed."],
  [CalendarCheck, "Pick a slot", "Choose from real, guaranteed time slots. A slot can only be confirmed for one patient, so there is no double booking."],
  [CreditCard, "Instant payment", "Pay securely by card through Stripe. Your appointment is confirmed the moment the payment is verified, and you can download a PDF receipt."],
  [Video, "Get consultation", "Visit the clinic or join by video. Your doctor can issue a digital prescription and consultation notes right after the visit."],
];
const FAQ = [
  ["What if my payment fails?", "Your slot is released and nothing is charged. You can try again from the doctor’s profile."],
  ["Can I cancel an appointment?", "Yes. Pending appointments can be cancelled from your dashboard. Confirmed visits are managed with the clinic."],
  ["Does the AI assistant diagnose me?", "No. It gives general triage guidance and suggests a department. It never replaces a doctor’s advice."],
  ["Is my health information private?", "Only you and your doctor can see your symptoms and prescriptions."],
];
export default function Page() {
  return (
    <div className="container-x py-12">
      <PageHead title="How CareSync works" subtitle="From first symptom to prescription in four steps." />
      <ol className="grid gap-5 md:grid-cols-2">
        {STEPS.map(([Icon, t, d], i) => (
          <li key={t} className="card flex min-h-[190px] gap-5 p-6">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-[var(--mint-ink)]"><Icon size={22} /></span>
            <div><p className="text-sm font-bold text-brand">Step {i + 1}</p><h2 className="mt-1 text-2xl">{t}</h2><p className="mt-2 text-muted">{d}</p></div>
          </li>
        ))}
      </ol>
      <h2 className="mb-6 mt-16 text-3xl">Common questions</h2>
      <div className="grid gap-4 md:grid-cols-2">{FAQ.map(([q, a]) => <div key={q} className="card p-5"><h3 className="!font-sans text-base font-bold">{q}</h3><p className="mt-2 text-sm text-muted">{a}</p></div>)}</div>
      <div className="mt-12 text-center"><Link href="/doctors" className="btn btn-primary">Find a specialist</Link></div>
    </div>
  );
}
