import Image from "next/image";
import Link from "next/link";
import { testimonials } from "../../data/testimonials";

function initials(name) {
  const parts = name.trim().split(/\s+/);
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (parts[0][0] + last).toUpperCase();
}

function TestimonialCard({ quote, name, role, company, relation, photo }) {
  return (
    <figure className="card card-hover flex h-full flex-col justify-between p-6 sm:p-7">
      <blockquote className="whitespace-pre-line text-lg leading-relaxed">
        “{quote}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4">
        {photo ? (
          <Image
            src={photo}
            alt={name}
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-edge bg-raised font-bold text-amber"
          >
            {initials(name)}
          </span>
        )}
        <span className="min-w-0">
          <span className="block font-bold">{name}</span>
          <span className="block text-soft">
            {[[role, company].filter(Boolean).join(", "), relation].filter(Boolean).join(" · ")}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

// Shows only the notes added to src/data/testimonials.js, and nothing until
// there is at least one. People write theirs on /kind-words.
export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="words" className="py-16 sm:py-24">
      <div className="wrap">
        <h2 className="section-title">What people say about working with me</h2>
        <ul className={`mt-10 grid gap-5 ${testimonials.length > 1 ? "md:grid-cols-2" : "max-w-3xl"}`}>
          {testimonials.map((t) => (
            <li key={t.name + t.quote} className="reveal">
              <TestimonialCard {...t} />
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <Link href="/kind-words" className="text-link">Know me too? Add your words</Link>
        </p>
      </div>
    </section>
  );
}
