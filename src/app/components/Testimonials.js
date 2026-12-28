import Link from "next/link";
import { getApprovedTestimonials } from "../../lib/testimonials";
import TestimonialCard from "./TestimonialCard";

// Shows approved notes only, and nothing until there is at least one.
export default async function Testimonials() {
  const notes = await getApprovedTestimonials();
  if (notes.length === 0) return null;

  return (
    <section id="words" className="py-16 sm:py-24">
      <div className="wrap">
        <h2 className="section-title">What people say about working with me</h2>
        <ul className={`mt-10 grid gap-5 ${notes.length > 1 ? "md:grid-cols-2" : "max-w-3xl"}`}>
          {notes.map((note) => (
            <li key={note.id} className="reveal min-w-0"><TestimonialCard note={note} /></li>
          ))}
        </ul>
        <p className="mt-8"><Link href="/kind-words" className="text-link">Know me too? Add your words</Link></p>
      </div>
    </section>
  );
}
