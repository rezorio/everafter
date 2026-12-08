import Link from "next/link";
import { Logo } from "@/components/Logo";
import { nav, services, site } from "@/data/site";

const heading = "label mb-3 text-champagne";
const row = "py-2.5"; // 44px tall, easy to tap

export function Footer() {
  return (
    <footer className="bg-ink px-5 pt-20 text-ivory md:px-16">
      {/* phone: 2 columns. tablet: logo on its own row. wide: all four in one row */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 pb-16 md:grid-cols-[repeat(3,auto)] md:justify-between xl:grid-cols-[22rem_repeat(3,auto)]">
        <div className="col-span-full xl:col-span-1">
          <Logo onDark className="h-auto w-full max-w-sm" />
          <p className="mt-6 max-w-xs">Wedding and event planning in Metro Manila, Tagaytay and wherever you want to celebrate.</p>
        </div>

        <nav aria-label="Footer">
          <h2 className={heading}>Explore</h2>
          <ul>
            {nav.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className={`link-line inline-block ${row}`}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>We plan</h2>
          <ul>
            {services.map(([name]) => (
              <li key={name} className={row}>{name}</li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 md:col-span-1">
          <h2 className={heading}>Say hello</h2>
          <ul>
            <li>
              <a href={`mailto:${site.email}`} className={`link-line inline-block ${row}`}>{site.email}</a>
            </li>
            {/* not linked: the handles are samples and could belong to someone */}
            <li className={row}>{site.instagram}</li>
            <li className={row}>Messenger: {site.messenger}</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-10 border-t border-champagne/50 py-4 text-[0.8125rem] text-stone">
        <p className="py-3">© 2026 {site.name} · An Ozer company</p>
        <div className="flex gap-10">
          <a href="https://rezodev.site" className="link-line py-3">Website by REZO</a>
          {/* "#top" with no matching id scrolls to the top of the page, no script needed */}
          <a href="#top" className="link-line py-3">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
