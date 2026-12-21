import Link from "next/link";
export function LogoMark({ size = 32 }) {
  return (
    <span style={{ width: size, height: size }} className="inline-flex items-center justify-center rounded-lg bg-brand text-[var(--on-brand)]" aria-hidden="true">
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M12 4v16M4 12h16" /></svg>
    </span>
  );
}
export default function Logo({ href = "/" }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 no-underline" aria-label="CareSync home">
      <LogoMark />
      <span className="serif text-[22px] font-bold">CareSync</span>
    </Link>
  );
}
