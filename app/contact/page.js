import ContactForm from "./ContactForm";
import { Mail, Phone, Siren } from "lucide-react";
import { PageHead } from "@/components/ui";
export const metadata = { title: "Contact" };
export default function Page() {
  return (
    <div className="container-x py-12">
      <PageHead title="Contact us" subtitle="Questions about a booking or payment? Send us a message and it becomes a support ticket our team will answer." />
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <ContactForm />
        <div className="space-y-5">
          <div className="card space-y-4 p-6">
            <p className="flex items-center gap-3 text-sm"><Phone size={18} className="text-brand" /><span><span className="block font-semibold">Support hotline</span>+880 9611-274200 (9am–9pm, daily)</span></p>
            <p className="flex items-center gap-3 text-sm"><Mail size={18} className="text-brand" /><span><span className="block font-semibold">Email</span>support@caresync.com</span></p>
            <p className="flex items-center gap-3 text-sm"><Siren size={18} className="text-[var(--danger)]" /><span><span className="block font-semibold">Emergency helpline</span><a href="tel:999" className="font-bold">999</a> — call immediately for urgent medical emergencies</span></p>
          </div>
          <div className="card overflow-hidden">
            <iframe title="CareSync office location in Dhaka" src="https://www.google.com/maps?q=Dhanmondi,+Dhaka&output=embed" className="h-[300px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </div>
    </div>
  );
}
