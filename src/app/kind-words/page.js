import Link from "next/link";
import Header from "../components/Header";
import TestimonialForm from "../components/TestimonialForm";

const title = "Kind words | Hamja Mohtadee";
const description = "Worked or studied with Hamja Mohtadee? Share a few words about the experience.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, url: "/kind-words", type: "website", images: ["/profile.jpg"] },
};

export default function KindWords() {
  return (
    <>
      <Header />
      <main className="hero-glow">
        <div className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <h1 className="section-title">Worked or studied with me? Say a few words</h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-[#CDD2DD]">
              If we have been colleagues, classmates or friends, I would like to
              hear what I am like to work with. Honest is better than polite.
            </p>
            <p className="mt-4 max-w-md leading-relaxed text-soft">
              Your note comes to me first, and appears on my portfolio once I
              approve it. Your photo appears only if you say yes. If you
              leave your email, it is never shown.
            </p>
            <p className="mt-6"><Link href="/" className="text-link">Back to my portfolio</Link></p>
          </div>
          <TestimonialForm />
        </div>
      </main>
    </>
  );
}
