import Link from "next/link";
import Logo from "./Logo";

const XLogo = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.227-8.26L1.5 2.25h7.192l6.131 8.1 5.72-6.547h7.895l-6.471 7.404L18.244 2.25zm-2.617 18.5h2.639L6.761 4.25H4.129l11.498 16.5z" /></svg>
);

const FacebookLogo = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7h2.35l.45-3h-2.8V9.07c0-.87.24-1.46 1.5-1.46h1.6V4.92c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.9 1.4-3.9 3.99V11H7.5v3h2.86v7h3.14z" /></svg>
);

const LinkedInLogo = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.16h4.52V23H.24V8.16zM8.34 8.16h4.33v2.03h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.01 5.42 6.92V23h-4.52v-7.23c0-1.72-.03-3.94-2.4-3.94-2.4 0-2.77 1.87-2.77 3.81V23H8.34V8.16z" /></svg>
);

const InstagramLogo = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" /></svg>
);

const YoutubeLogo = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.5 12s0-3.6-.46-5.16a2.9 2.9 0 0 0-2.03-2.03C18.25 4.5 12 4.5 12 4.5s-6.25 0-8.01.31A2.9 2.9 0 0 0 1.96 6.84C1.5 8.4 1.5 12 1.5 12s0 3.6.46 5.16c.25.93 1 1.67 1.94 2.03C5.75 19.5 12 19.5 12 19.5s6.25 0 8.01-.31a2.9 2.9 0 0 0 2.03-2.03c.46-1.56.46-5.16.46-5.16zM9.8 15.27V8.73L15.5 12l-5.7 3.27z" /></svg>
);

const SOCIALS = [
  ["https://x.com", "CareSync on X", XLogo],
  ["https://facebook.com", "CareSync on Facebook", FacebookLogo],
  ["https://linkedin.com", "CareSync on LinkedIn", LinkedInLogo],
  ["https://instagram.com", "CareSync on Instagram", InstagramLogo],
  ["https://youtube.com", "CareSync on YouTube", YoutubeLogo],
];

const col = (title, links) => (
  <div>
    <h3 className="!font-sans text-xs font-semibold uppercase tracking-[.14em] text-muted">{title}</h3>
    <ul className="mt-4 space-y-2.5 text-sm">
      {links.map(([href, label]) => (<li key={label}><Link href={href} className="no-underline hover:underline">{label}</Link></li>))}
    </ul>
  </div>
);

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted">Verified specialists, guaranteed slots and secure payments in one place.</p>
          <p className="mt-4 max-w-xs text-xs text-muted">Health disclaimer: CareSync and its AI Health Assistant provide general guidance only and do not replace professional medical advice, diagnosis or treatment. In an emergency, call 999.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {SOCIALS.map(([href, label, Icon]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="icon-btn !h-10 !w-10"><Icon /></a>
            ))}
          </div>
        </div>
        {col("Patients", [["/doctors", "Find Specialists"], ["/departments", "Clinics & Departments"], ["/ai-assistant", "AI Health Assistant"], ["/how-it-works", "How It Works"]])}
        {col("Platform", [["/about", "About Us"], ["/contact", "Contact"], ["/register", "Join as a specialist"], ["/login", "Login"]])}
        <div>
          {col("Support", [["/dashboard", "Dashboard"], ["/contact", "Support ticket"]])}
          <div className="emergency-box mt-5 rounded-xl p-4 text-sm"><span className="block">Emergency helpline</span><a href="tel:999" className="serif text-2xl no-underline">999</a></div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x py-5 text-sm text-muted">
          <p>© {new Date().getFullYear()} CareSync. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
