"use client";

import Link from "next/link";
import { FaBars } from "react-icons/fa6";

export default function MobileMenu({ links }) {
  const close = (event) => event.currentTarget.closest("details").removeAttribute("open");

  return (
    <details className="relative md:hidden">
      <summary aria-label="Menu" className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-edge bg-panel [&::-webkit-details-marker]:hidden">
        <FaBars aria-hidden="true" />
      </summary>
      <nav aria-label="Mobile" className="absolute right-0 top-[52px] w-52 rounded-2xl border border-edge bg-panel p-2 shadow-2xl">
        {links.map(([href, label]) => (
          <Link key={href} href={href} onClick={close} className="block rounded-xl px-4 py-3 font-semibold hover:bg-raised">{label}</Link>
        ))}
      </nav>
    </details>
  );
}
