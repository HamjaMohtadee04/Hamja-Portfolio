import Header from "../components/Header";
import AdminPanel from "./AdminPanel";

export const metadata = {
  title: "Approve notes | Hamja Mohtadee",
  robots: { index: false, follow: false },
};

export default function Admin() {
  return (
    <>
      <Header />
      <main className="wrap min-h-[70vh] py-14"><AdminPanel /></main>
    </>
  );
}
