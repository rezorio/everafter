import Link from "next/link";
import { Logo } from "@/components/Logo";
import { nav } from "@/data/site";

// overlay: sits on top of a full-bleed photo (home hero) instead of on ivory
export function Header({ overlay = false }: { overlay?: boolean }) {
  return (
    <header
      className={`flex flex-col items-center gap-2 px-5 py-4 md:flex-row md:justify-between md:gap-4 md:px-16 md:py-5 ${
        // mb-auto, not absolute: the header keeps its own room, so a tall headline can't run into it
        overlay ? "relative z-10 mb-auto text-ivory" : "text-ink"
      }`}
    >
      <Link href="/" className="press">
        <Logo onDark={overlay} className="h-14 w-auto md:h-[4.5rem]" />
      </Link>
      <nav aria-label="Main">
        <ul className="label flex items-center gap-4 max-md:text-[0.6875rem] max-md:tracking-[0.14em] md:gap-10">
          {nav.map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="link-line py-2">{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
