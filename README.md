# Hamja Mohtadee: QA Engineer portfolio

Live site: [hamja-portfolio.vercel.app](https://hamja-portfolio.vercel.app)

My portfolio as a QA Engineer working on AI, fintech and healthcare products. It covers what I test, my experience, my automation projects and a sample bug report.

Built with Next.js, React and Tailwind CSS. Contact messages use Formspree, and kind words are stored in Supabase.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Before pushing, run `npm run lint` and `npm run build`.

## Kind words

Colleagues and friends write a note on `/kind-words`. It is saved in Supabase as waiting, and appears on the portfolio only after I approve it on `/admin`. The database and its access rules are in `supabase/setup.sql`.

## Update the content

| To change | Edit |
| --- | --- |
| Experience, projects, tools, bug report | `src/data/portfolio.js` |
| Quotes from colleagues and friends | Log in at `/admin` and approve them |
| CV | `public/resume.pdf` |
| "What I test" cards | `src/app/components/TestingCards.js` |
| Introduction | `src/app/page.js` |
