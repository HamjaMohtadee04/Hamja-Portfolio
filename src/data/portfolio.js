// Everything on the site that comes from the CV lives here.
// Update this file (and public/resume.pdf) when the CV changes.

export const profile = {
  email: "hamzamohtadi225@gmail.com",
  phone: "+880 1307905567",
  linkedin: "https://www.linkedin.com/in/hamjamohtadee",
  github: "https://github.com/HamjaMohtadee04",
  leetcode: "https://leetcode.com/u/hamjaMohtadee/",
  hackerrank: "https://www.hackerrank.com/profile/hamzamohtadi225",
};

export const jobs = [
  {
    role: "Junior SQA Engineer",
    company: "Bizzntek Ltd.",
    place: "Dhaka, Bangladesh",
    dates: "Mar 2026 – Present",
    summary:
      "I test a global contractor and payments platform, where a wrong fee or payout is a real problem for someone.",
    points: [
      ["Payments", "End-to-end transaction flows: invoice generation, fees, commissions and payouts."],
      ["Integrations", "Payment provider and accounting export integrations, checked for correct data and error handling."],
      ["Access", "Test cases for role-based access and user offboarding."],
      ["Notifications", "Automated emails: triggers, recipients and content against templates."],
      ["Automation", "Playwright scripts for regression testing of core workflows."],
      ["Load", "k6 tests simulating 200+ concurrent users on the QA environment."],
      ["Reporting", "Jira bugs with steps, expected and actual results, severity and evidence. Progress and release risks shared before each release."],
    ],
  },
  {
    role: "SQA Engineer",
    company: "DeepMind Labs Ltd.",
    place: "Dhaka, Bangladesh",
    dates: "Aug 2025 – Jan 2026",
    summary:
      "I ran functional, UI, regression and exploratory testing on 4+ AI products in healthcare, fintech and vision.",
    points: [
      ["AI systems", "AI responses and image detection results for Egg Detection and RAG systems."],
      ["BankQR", "QR generation and transaction validation on Android and iOS."],
      ["Healthcare", "Role-based access and back-office workflows, to protect user data privacy."],
      ["Teamwork", "Clarified requirements with developers in Agile sprints, logged defects in Jira and verified fixes before release."],
    ],
  },
];

// The first project is the large card. `cases` are the real test cases in the repo.
export const projects = [
  {
    title: "SauceDemo checkout suite",
    tools: ["WebdriverIO", "Allure"],
    date: "Jun 2025",
    text: "End-to-end tests for saucedemo.com, from login to the order message. Product names and the total price are checked on the final checkout page.",
    url: "https://github.com/HamjaMohtadee04/saucedemo_website_automation_testing",
    cases: [
      ["locked_out_user", "Login is refused with the right error message"],
      ["standard_user", "Buys three items; names, total and order message are correct"],
      ["performance_glitch_user", "Sorts Z to A, buys the first item, total is correct"],
    ],
  },
  {
    title: "EverShop UI automation",
    tools: ["Selenium", "JavaScript", "Allure"],
    date: "May 2025",
    text: "Automates login, search and product flows on the demo.evershop.io store, with Allure reports for the results.",
    url: "https://github.com/HamjaMohtadee04/Selenium_Testing",
  },
  {
    title: "EverShop API tests",
    tools: ["Postman", "Newman"],
    date: "Apr 2025",
    text: "Chained REST requests that validate status codes, responses, auth tokens and errors. Newman runs the collection and writes an HTML report.",
    url: "https://github.com/HamjaMohtadee04/Automated_API_TESTING",
  },
];

export const toolkit = [
  ["AI tools", ["Claude Code", "Antigravity"], "I work efficiently with AI models and coding tools as part of my QA work."],
  ["Automation", ["Playwright", "Selenium", "WebdriverIO", "Cypress"]],
  ["API and load", ["Postman", "Newman", "k6"]],
  ["Management and delivery", ["Jira", "TestRail", "Excel", "Git", "GitHub Actions", "Docker"]],
  ["Languages and databases", ["JavaScript", "Python", "C", "SQL", "PostgreSQL", "MongoDB"]],
];

export const process = "Agile/Scrum, SDLC, STLC, test case design, bug reporting and test documentation";

export const certificates = [
  {
    name: "SQA: Manual & Automated Testing",
    url: "https://drive.google.com/file/d/1z-jbhRu4_wcj_roudtPbM56eUsbXy7jk/view",
  },
  {
    name: "Web Development Course",
    url: "https://drive.google.com/file/d/1dqcAvNluRNuFuH6ET3fI89U-8iVAEfHC/view",
  },
];

// Short facts under the introduction. All from the CV.
export const facts = [
  ["1+ year", "testing web and mobile apps"],
  ["4+", "AI products tested"],
  ["200+", "concurrent users in k6 load tests"],
  ["3", "automation projects on GitHub"],
];

// A real, reproducible defect on a public practice site. Never put a client's bug here.
export const bugReport = {
  title: "Checkout: typing a last name overwrites the first name, so the order cannot be completed",
  meta: [
    ["Severity", "High"],
    ["Site", "saucedemo.com"],
    ["Account", "problem_user"],
    ["Browser", "Chrome 159, macOS"],
    ["Reproduced", "2 of 2 attempts"],
  ],
  steps: [
    "Log in as problem_user with the password shown on the login page.",
    "Add the first product to the cart and go to checkout.",
    "Enter “Test” as first name, “User” as last name and “1000” as postal code.",
    "Select Continue.",
  ],
  expected: "All three fields keep their values and the order overview opens.",
  actual: "First name changes to “r”, last name stays empty, and the page shows “Error: Last Name is required”.",
  note: "The same steps work correctly for standard_user.",
  image: "/evidence/saucedemo-last-name.png",
};
