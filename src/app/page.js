import Image from "next/image";
import {
  FaArrowRight, FaCertificate, FaCheck, FaEnvelope, FaGithub,
  FaGraduationCap, FaLinkedin, FaPhone, FaTrophy,
} from "react-icons/fa6";
import BugReport from "./components/BugReport";
import ContactForm from "./components/ContactForm";
import Header from "./components/Header";
import TestingCards from "./components/TestingCards";
import Testimonials from "./components/Testimonials";
import Toolkit from "./components/Toolkit";
import { certificates, facts, jobs, profile, projects } from "../data/portfolio";

function External({ href, children, className = "text-link" }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

function CodeLink({ project }) {
  return (
    <External href={project.url} className="text-link inline-flex items-center gap-2">
      <FaGithub aria-hidden="true" /> View code<span className="sr-only"> for {project.title}</span>
    </External>
  );
}

function Tools({ project }) {
  return (
    <p className="text-soft">{project.tools.join(", ")} · {project.date}</p>
  );
}

export default function Home() {
  const [main, ...rest] = projects;

  return (
    <>
      <Header />

      <main id="top">
        <section className="hero-glow">
          <div className="wrap grid items-center gap-12 py-12 md:grid-cols-[1.35fr_1fr] md:py-16 lg:gap-20">
            <div className="rise">
              <h1 className="text-balance text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
                Hamja Mohtadee Ebne Mamun
              </h1>
              <p className="mt-6 max-w-xl text-xl leading-relaxed text-[#CDD2DD]">
                QA Engineer specialising in AI, fintech and healthcare products.
                I verify quality across web and mobile through functional, API
                and load testing, supported by Playwright and Selenium automation.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="/resume.pdf" target="_blank" className="btn btn-main">
                  View my CV <FaArrowRight aria-hidden="true" />
                </a>
                <External href={profile.linkedin} className="btn btn-quiet"><FaLinkedin aria-hidden="true" /> LinkedIn</External>
                <External href={profile.github} className="btn btn-quiet"><FaGithub aria-hidden="true" /> GitHub</External>
              </div>
            </div>

            <div className="rise mx-auto w-full max-w-[360px]" style={{ animationDelay: "0.15s" }}>
              <div className="rounded-3xl border border-edge bg-panel p-3 shadow-[0_30px_80px_-20px_rgb(70_100_190/0.55)]">
                <div className="relative aspect-[5/6] overflow-hidden rounded-2xl">
                  <Image
                    src="/profile.jpg"
                    alt="Portrait of Hamja Mohtadee"
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 360px"
                    className="scale-[1.05] object-cover object-top"
                  />
                </div>
                <p className="flex items-center gap-3 px-3 pb-2 pt-4">
                  <span aria-hidden="true" className="blink h-2.5 w-2.5 shrink-0 rounded-full bg-pass" />
                  <span>Junior SQA Engineer at <strong>Bizzntek</strong></span>
                </p>
              </div>
            </div>
          </div>
          <dl className="wrap grid grid-cols-2 gap-x-8 gap-y-7 pb-10 md:grid-cols-4">
            {facts.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end border-t border-edge pt-5">
                <dt className="mt-1 text-soft">{label}</dt>
                <dd className="text-3xl font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <TestingCards />

        <section id="experience" className="py-16 sm:py-24">
          <div className="wrap">
            <h2 className="section-title">Experience</h2>
            <div className="mt-10 space-y-6">
              {jobs.map((job) => (
                <article key={job.company} className="card reveal p-6 sm:p-9">
                  <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
                    <div>
                      <h3 className="text-2xl font-bold">{job.role}</h3>
                      <p className="mt-1 text-lg text-soft">{job.company} · {job.place}</p>
                    </div>
                    <p className="chip">{job.dates}</p>
                  </div>
                  <p className="mt-6 max-w-3xl text-lg leading-relaxed">{job.summary}</p>
                  <dl className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-2">
                    {job.points.map(([area, text]) => (
                      <div key={area} className="border-t border-edge pt-4">
                        <dt className="font-bold">{area}</dt>
                        <dd className="mt-1 leading-relaxed text-soft">{text}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="py-16 sm:py-24">
          <div className="wrap">
            <h2 className="section-title">Automation projects</h2>
            <article className="card reveal mt-10 grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
              <div>
                <h3 className="text-2xl font-bold">{main.title}</h3>
                <div className="mt-1"><Tools project={main} /></div>
                <p className="mb-6 mt-5 leading-relaxed">{main.text}</p>
                <CodeLink project={main} />
              </div>
              <div className="rounded-2xl border border-edge bg-ground p-5 sm:p-6">
                <h4 className="font-bold">Test cases in this suite</h4>
                <ul className="mt-2 divide-y divide-edge">
                  {main.cases.map(([user, text]) => (
                    <li key={user} className="flex gap-4 py-4 last:pb-0">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pass/15 text-xs text-pass"><FaCheck aria-hidden="true" /></span>
                      <span className="min-w-0">
                        <code className="break-words text-[15px]">{user}</code>
                        <span className="mt-1 block text-soft">{text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {rest.map((p) => (
                <article key={p.title} className="card card-hover reveal flex flex-col items-start p-6 sm:p-8">
                  <h3 className="text-xl font-bold">{p.title}</h3>
                  <div className="mt-1"><Tools project={p} /></div>
                  <p className="mb-6 mt-4 leading-relaxed">{p.text}</p>
                  <div className="mt-auto"><CodeLink project={p} /></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <BugReport />

        <Toolkit />

        <section className="py-16 sm:py-24">
          <div className="wrap">
            <h2 className="section-title">Education and achievements</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <div className="card reveal p-6 sm:p-7">
                <FaGraduationCap aria-hidden="true" className="text-2xl text-amber" />
                <h3 className="mt-4 text-lg font-bold">B.Sc. in Computer Science &amp; Engineering</h3>
                <p className="mt-2 text-soft">University of Chittagong<br />Jan 2019 – Dec 2024</p>
              </div>
              <div className="card reveal p-6 sm:p-7">
                <FaCertificate aria-hidden="true" className="text-2xl text-amber" />
                <h3 className="mt-4 text-lg font-bold">Certificates</h3>
                <ul className="mt-2 space-y-2">
                  {certificates.map((c) => (
                    <li key={c.name}><External href={c.url}>{c.name}</External></li>
                  ))}
                </ul>
              </div>
              <div className="card reveal p-6 sm:p-7">
                <FaTrophy aria-hidden="true" className="text-2xl text-amber" />
                <h3 className="mt-4 text-lg font-bold">Runners-up in Robo Soccer</h3>
                <p className="mt-2 text-soft">Engineering Day 2022, University of Chittagong</p>
                <p className="mt-4">
                  100+ problems solved on <External href={profile.leetcode}>LeetCode</External>,{" "}
                  <External href={profile.hackerrank}>HackerRank</External> and UVA.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Testimonials />

        <section id="contact" className="py-16 sm:py-24">
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div>
              <h2 className="section-title">Have something that needs testing?</h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-soft">
                Tell me about the product and the role. You can also reach me directly.
              </p>
              <div className="mt-6 space-y-4 text-lg">
                <a href={`mailto:${profile.email}`} className="flex w-fit items-center gap-3 break-all hover:text-amber"><FaEnvelope aria-hidden="true" className="shrink-0 text-soft" />{profile.email}</a>
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="flex w-fit items-center gap-3 hover:text-amber"><FaPhone aria-hidden="true" className="shrink-0 text-soft" />{profile.phone}</a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-edge py-8 text-soft">
        <div className="wrap">© 2026 Hamja Mohtadee Ebne Mamun</div>
      </footer>
    </>
  );
}
