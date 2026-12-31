const express = require('express');
const app = express();

const scholarships = [
  {
    name: "AICTE - Swanath Scholarship Scheme (Technical Degree)",
    state: "India",
    categories: ["General", "BC", "EBC", "SC", "ST", "Minority"],
    levels: ["Degree", "B.Tech"],
    income_limit_lakh: 8,
    benefit: "INR 50,000 per year",
    window_text: "Applications open through 2026-12-31",
    status: "open",
    official_url: "https://scholarships.gov.in/public/schemeGuidelines/AICTE/AICTE_3039_G.pdf"
  },
  {
    name: "AICTE - Pragati Scholarship Scheme for Girl Students (Technical Degree)",
    state: "India",
    categories: ["General", "BC", "EBC", "SC", "ST", "Minority"],
    levels: ["Degree", "B.Tech"],
    income_limit_lakh: 8,
    benefit: "INR 50,000 per year",
    window_text: "Applications open through 2026-12-31",
    status: "open",
    official_url: "https://scholarships.gov.in/public/schemeGuidelines/AICTE/AICTE_2010_G.pdf"
  },
  {
    name: "AICTE - Pragati Scholarship Scheme for Girl Students (Technical Diploma)",
    state: "India",
    categories: ["General", "BC", "EBC", "SC", "ST", "Minority"],
    levels: ["Diploma"],
    income_limit_lakh: 8,
    benefit: "INR 50,000 per year",
    window_text: "Applications open through 2026-12-31",
    status: "open",
    official_url: "https://scholarships.gov.in/public/schemeGuidelines/AICTE/AICTE_2011_G.pdf"
  }
];

app.get('/', (req, res) => res.send('Hello from Scholarship Finder'));
app.get('/api/scholarships', (req, res) => {
  res.json(scholarships);
});
app.listen(3000, () => console.log('Running on http://localhost:3000'));
