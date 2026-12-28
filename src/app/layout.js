import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const title = "Hamja Mohtadee | QA Engineer";
const description =
  "QA Engineer specialising in AI, fintech and healthcare products. Functional, API, mobile and load testing, with Playwright and Selenium automation.";

export const metadata = {
  metadataBase: new URL("https://hamja-portfolio.vercel.app"),
  title,
  description,
  openGraph: { title, description, url: "/", type: "website", images: ["/profile.jpg"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
