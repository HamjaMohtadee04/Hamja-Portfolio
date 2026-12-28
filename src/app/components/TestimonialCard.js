function initials(name) {
  const parts = name.trim().split(/\s+/);
  const last = parts.length > 1 ? [...parts[parts.length - 1]][0] : "";
  return ([...parts[0]][0] + last).toUpperCase();
}

export default function TestimonialCard({ note, children }) {
  const { message, name, role, company, relation, photo } = note;
  const job = [role, company].filter(Boolean).join(", ");

  return (
    <figure className="card flex h-full flex-col justify-between p-6 sm:p-7">
      <blockquote className="whitespace-pre-line break-words text-lg leading-relaxed">“{message}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-4">
        {photo ? (
          // A small inline picture, so next/image has nothing to optimise.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt={name} width={56} height={56} className="h-14 w-14 shrink-0 rounded-full object-cover" />
        ) : (
          <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-edge bg-raised font-bold text-amber">
            {initials(name)}
          </span>
        )}
        <span className="min-w-0 break-words">
          <span className="block font-bold">{name}</span>
          <span className="block text-soft">{[job, relation].filter(Boolean).join(" · ")}</span>
        </span>
      </figcaption>
      {children}
    </figure>
  );
}
