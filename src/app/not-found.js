import Link from "next/link";
import Header from "./components/Header";

export const metadata = { title: "Page not found | Hamja Mohtadee" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="hero-glow">
        <div className="wrap flex min-h-[calc(100vh-69px)] flex-col items-start justify-center py-16">
          <h1 className="section-title">This page does not exist</h1>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-soft">
            The link may be old or mistyped. If you followed it from this site,
            please report it. I do like a good bug report.
          </p>
          <Link href="/" className="btn btn-main mt-8">Go to my portfolio</Link>
        </div>
      </main>
    </>
  );
}
