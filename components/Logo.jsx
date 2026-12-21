import Link from "next/link";
export function LogoMark({ size = 32 }) {
  return (
    <img src="/logo-icon.svg" alt="" width={size} height={size} className="shrink-0 rounded-lg" aria-hidden="true" />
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
