import Image from "next/image";
import { bugReport as bug } from "../../data/portfolio";

export default function BugReport() {
  return (
    <section id="bug-report" className="py-16 sm:py-24">
      <div className="wrap">
        <h2 className="section-title">How I report a bug</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-soft">
          A sample report from a public practice site. Client defects stay private.
        </p>
        <article className="card reveal mt-10 p-6 sm:p-9">
          <h3 className="max-w-3xl text-xl font-bold leading-snug sm:text-2xl">{bug.title}</h3>
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4 border-y border-edge py-5">
            {bug.meta.map(([label, value]) => (
              <div key={label}>
                <dt className="text-soft">{label}</dt>
                <dd className={`font-semibold ${label === "Severity" ? "text-[#FF8F8F]" : ""}`}>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-7 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h4 className="font-bold">Steps to reproduce</h4>
              <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed marker:text-soft">
                {bug.steps.map((step) => <li key={step} className="pl-1">{step}</li>)}
              </ol>
              <h4 className="mt-6 font-bold text-pass">Expected result</h4>
              <p className="mt-1 leading-relaxed">{bug.expected}</p>
              <h4 className="mt-5 font-bold text-[#FF8F8F]">Actual result</h4>
              <p className="mt-1 leading-relaxed">{bug.actual}</p>
              <p className="mt-5 leading-relaxed text-soft">{bug.note}</p>
            </div>
            <figure>
              <Image
                src={bug.image}
                alt="SauceDemo checkout form with first name r, an empty last name and the error Last Name is required"
                width={1000}
                height={640}
                sizes="(max-width: 1024px) 90vw, 480px"
                className="h-auto w-full rounded-xl border border-edge"
              />
              <figcaption className="mt-3 text-soft">Screen after selecting Continue</figcaption>
            </figure>
          </div>
        </article>
      </div>
    </section>
  );
}
