import {
  FaBrain, FaCheck, FaCode, FaGaugeHigh, FaMagnifyingGlass, FaMobileScreen,
  FaMoneyBillTransfer, FaPlug, FaRotate, FaShieldHalved, FaUserShield, FaXmark,
} from "react-icons/fa6";

const flow = ["Invoice", "Fees", "Commission", "Payout"];
const load = [14, 22, 30, 41, 50, 62, 71, 82, 92, 100, 100, 100];

const small = [
  [FaRotate, "Regression and smoke", "Checking that a new release has not broken what already worked."],
  [FaMagnifyingGlass, "Exploratory and UI", "Going off the expected path to find what scripted test cases miss."],
  [FaPlug, "Integration", "Payment providers, accounting exports and automated emails."],
  [FaMobileScreen, "Mobile", "BankQR on Android and iOS: QR generation and transaction validation."],
  [FaCode, "API", "Status codes, responses, auth tokens and errors with Postman and Newman."],
];

function Head({ icon: Icon, title, children }) {
  return (
    <>
      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-edge bg-raised text-lg text-amber">
        <Icon aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-xl font-bold">{title}</h3>
      <p className="mt-2 leading-relaxed text-soft">{children}</p>
    </>
  );
}

export default function TestingCards() {
  return (
    <section id="testing" className="py-16 sm:py-24">
      <div className="wrap">
        <h2 className="section-title">What I test</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <article className="card card-hover reveal p-6 sm:p-8 md:col-span-2 lg:col-span-1">
            <Head icon={FaBrain} title="AI products">
              Validating AI responses, RAG answers and image detection results
              for accuracy, on 4+ AI products in healthcare, fintech and vision.
            </Head>
          </article>

          <article className="card card-hover reveal flex flex-col justify-between gap-10 p-6 sm:p-8 md:col-span-2">
            <div className="max-w-xl">
              <Head icon={FaMoneyBillTransfer} title="Payments, end to end">
                I follow the money through the whole flow and check that the
                figures are still right at every step.
              </Head>
            </div>
            <div className="relative">
              <div aria-hidden="true" className="absolute inset-x-[12.5%] top-[15px] h-0.5 bg-edge">
                <span className="travel absolute -top-[5px] -ml-1.5 h-3 w-3 rounded-full bg-amber shadow-[0_0_14px_#FFB800]" />
              </div>
              <ol className="grid grid-cols-4">
                {flow.map((step) => (
                  <li key={step} className="flex flex-col items-center gap-3 text-center text-sm font-semibold sm:text-base">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-edge bg-raised text-sm text-pass">
                      <FaCheck aria-hidden="true" />
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </article>

          <article className="card card-hover reveal flex flex-col justify-between gap-8 p-6 sm:p-8">
            <div>
              <Head icon={FaGaugeHigh} title="Load">
                k6 tests on the QA environment.
              </Head>
            </div>
            <div>
              <div aria-hidden="true" className="flex h-20 items-end gap-1.5">
                {load.map((h, i) => (
                  <span key={i} style={{ height: `${h}%` }} className={`grow flex-1 rounded-sm ${h === 100 ? "bg-amber" : "bg-[#4B5B8C]"}`} />
                ))}
              </div>
              <p className="mt-4"><strong className="text-3xl">200+</strong> <span className="text-soft">concurrent users</span></p>
            </div>
          </article>

          <article className="card card-hover reveal p-6 sm:p-8">
            <Head icon={FaShieldHalved} title="Security scan reports">
              I check security scan reports and verify the findings they raise.
            </Head>
          </article>

          <article className="card card-hover reveal p-6 sm:p-8 lg:row-span-2">
            <Head icon={FaUserShield} title="Role-based access">
              People should see only what their role allows, and nothing after
              they leave. Tested on payments and healthcare platforms.
            </Head>
            <ul className="mt-6 space-y-3">
              {[["Allowed role", true], ["Wrong role", false], ["Offboarded user", false]].map(([who, ok]) => (
                <li key={who} className="flex items-center justify-between gap-3 rounded-xl border border-edge bg-ground px-4 py-3">
                  <span className="font-semibold">{who}</span>
                  <span className={`flex items-center gap-2 ${ok ? "text-pass" : "text-[#FF8F8F]"}`}>
                    {ok ? <FaCheck aria-hidden="true" /> : <FaXmark aria-hidden="true" />}
                    {ok ? "Opens" : "Blocked"}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          {small.slice(0, 2).map(([icon, title, text]) => (
            <article key={title} className="card card-hover reveal p-6 sm:p-8"><Head icon={icon} title={title}>{text}</Head></article>
          ))}

          {small.slice(2).map(([icon, title, text]) => (
            <article key={title} className="card card-hover reveal p-6 sm:p-8"><Head icon={icon} title={title}>{text}</Head></article>
          ))}
        </div>
      </div>
    </section>
  );
}
