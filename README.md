# Hamja Mohtadee: QA Engineer portfolio

Live site: [hamja-portfolio.vercel.app](https://hamja-portfolio.vercel.app)

My portfolio as a QA Engineer working on AI, fintech and healthcare products. It covers what I test, my experience, my automation projects and a sample bug report.

Built with Next.js, React and Tailwind CSS. The forms use Formspree.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Before pushing, run `npm run lint` and `npm run build`.

## Update the content

| To change | Edit |
| --- | --- |
| Experience, projects, tools, bug report | `src/data/portfolio.js` |
| Quotes from colleagues and friends | `src/data/testimonials.js` |
| Their photos (only with permission) | `public/people/` |
| CV | `public/resume.pdf` |
| "What I test" cards | `src/app/components/TestingCards.js` |
| Introduction | `src/app/page.js` |
