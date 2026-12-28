import {
  SiC, SiClaude, SiCypress, SiDocker, SiGit, SiGithubactions, SiJavascript, SiJira, SiK6,
  SiMongodb, SiPostgresql, SiPostman, SiPython, SiSelenium, SiTestrail, SiWebdriverio,
} from "react-icons/si";
import { FaDatabase, FaFileExcel, FaMasksTheater, FaPaperPlane, FaWandMagicSparkles } from "react-icons/fa6";
import { process, toolkit } from "../../data/portfolio";

const icons = {
  "Claude Code": SiClaude, Antigravity: FaWandMagicSparkles,
  Playwright: FaMasksTheater, Selenium: SiSelenium, WebdriverIO: SiWebdriverio, Cypress: SiCypress,
  Postman: SiPostman, Newman: FaPaperPlane, k6: SiK6, Jira: SiJira, TestRail: SiTestrail,
  Excel: FaFileExcel, Git: SiGit, "GitHub Actions": SiGithubactions, Docker: SiDocker,
  JavaScript: SiJavascript, Python: SiPython, C: SiC, SQL: FaDatabase,
  PostgreSQL: SiPostgresql, MongoDB: SiMongodb,
};

export default function Toolkit() {
  return (
    <section className="py-16 sm:py-24">
      <div className="wrap">
        <h2 className="section-title">Tools I work with</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {toolkit.map(([group, items, note]) => (
            <div key={group} className={`card reveal p-6 sm:p-7 ${note ? "md:col-span-2" : ""}`}>
              <h3 className="text-lg font-bold">{group}</h3>
              {note && <p className="mt-2 max-w-2xl leading-relaxed text-soft">{note}</p>}
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {items.map((name) => {
                  const Icon = icons[name];
                  return (
                    <li key={name} className="chip">
                      {Icon && <Icon aria-hidden="true" className="text-soft" />} {name}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 leading-relaxed text-soft">How I work: {process}.</p>
      </div>
    </section>
  );
}
