import Link from "next/link";
import MobileMenu from "./MobileMenu";

const nav = [
  ["/#testing", "Testing"],
  ["/#experience", "Experience"],
  ["/#projects", "Projects"],
  ["/kind-words", "Kind words"],
  ["/#contact", "Contact"],
];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-edge bg-ground/85 backdrop-blur-md">
      <div className="wrap flex min-h-[68px] items-center justify-between gap-6">
        <Link href="/" className="text-lg font-bold">Hamja Mohtadee</Link>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {nav.map(([href, label]) => (
            <Link key={href} href={href} className="py-2 text-soft transition-colors hover:text-white">{label}</Link>
          ))}
        </nav>
        <MobileMenu links={nav} />
      </div>
    </header>
  );
}
