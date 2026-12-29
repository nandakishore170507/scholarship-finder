const scholarships = [
  {
    name: "AICTE - Swanath Scholarship Scheme (Technical Degree)",
    state: "Andhra Pradesh; Telangana",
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
    state: "Andhra Pradesh; Telangana",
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
    state: "Andhra Pradesh; Telangana",
    categories: ["General", "BC", "EBC", "SC", "ST", "Minority"],
    levels: ["Diploma"],
    income_limit_lakh: 8,
    benefit: "INR 50,000 per year",
    window_text: "Applications open through 2026-12-31",
    status: "open",
    official_url: "https://scholarships.gov.in/public/schemeGuidelines/AICTE/AICTE_2011_G.pdf"
  },
  {
    name: "AICTE - Saksham Scholarship Scheme for Specially Abled Students (Technical Diploma)",
    state: "Andhra Pradesh; Telangana",
    categories: ["General", "BC", "EBC", "SC", "ST", "Minority"],
    levels: ["Diploma"],
    income_limit_lakh: 8,
    benefit: "INR 50,000 per year",
    window_text: "Applications open through 2026-12-31",
    status: "open",
    official_url: "https://scholarships.gov.in/public/schemeGuidelines/AICTE/AICTE_2013_G.pdf"
  },
  {
    name: "AICTE - Saksham Scholarship Scheme for Specially Abled Students (Technical Degree)",
    state: "Andhra Pradesh; Telangana",
    categories: ["General", "BC", "EBC", "SC", "ST", "Minority"],
    levels: ["Degree", "B.Tech"],
    income_limit_lakh: 8,
    benefit: "INR 50,000 per year",
    window_text: "Applications open through 2026-12-31",
    status: "open",
    official_url: "https://scholarships.gov.in/public/schemeGuidelines/AICTE/AICTE_2012_G.pdf"
  },
  {
    name: "AICTE - Swanath Scholarship Scheme (Technical Diploma)",
    state: "Andhra Pradesh; Telangana",
    categories: ["General", "BC", "EBC", "SC", "ST", "Minority"],
    levels: ["Diploma"],
    income_limit_lakh: 8,
    benefit: "INR 50,000 per year",
    window_text: "Applications open through 2026-12-31",
    status: "open",
    official_url: "https://scholarships.gov.in/public/schemeGuidelines/AICTE/AICTE_3038_G.pdf"
  },
  {
    name: "PM-USP Central Sector Scheme of Scholarship for College and University Students",
    state: "Andhra Pradesh; Telangana",
    categories: ["General", "BC", "EBC", "SC", "ST", "Minority"],
    levels: ["Degree", "B.Tech", "PG"],
    income_limit_lakh: 4.5,
    benefit: "INR 12,000 per year at graduation; rates vary by course year",
    window_text: "Applications open through 2026-12-31",
    status: "open",
    official_url: "https://scholarships.gov.in/public/schemeGuidelines/CSSS_GUIDLINES_07022024_updated.pdf"
  },
  {
    name: "PM YASASVI Top Class Education in Schools for OBC, EBC and DNT Students",
    state: "Andhra Pradesh; Telangana",
    categories: ["BC", "EBC", "DNT"],
    levels: ["School"],
    income_limit_lakh: 2.5,
    benefit: "Tuition, hostel and eligible school costs",
    window_text: "Applications open through 2026-12-31",
    status: "open",
    official_url: "https://scholarships.gov.in/public/schemeGuidelines/3061_G.pdf"
  },
  {
    name: "PM YASASVI Top Class Education in College for OBC, EBC and DNT Students",
    state: "Andhra Pradesh; Telangana",
    categories: ["BC", "EBC", "DNT"],
    levels: ["Degree", "B.Tech", "PG"],
    income_limit_lakh: 2.5,
    benefit: "Tuition, living expenses, books and one-time computer assistance",
    window_text: "Applications closed 2026-12-11",
    status: "closed",
    official_url: "https://scholarships.gov.in/public/schemeGuidelines/ApprovedmodifieddraftofTopClassCollege.pdf"
  },
  {
    name: "Post Matric Scholarship for Students with Disabilities",
    state: "Andhra Pradesh; Telangana",
    categories: ["General", "BC", "EBC", "SC", "ST", "Minority"],
    levels: ["Post-matric", "Diploma", "Degree", "B.Tech", "PG"],
    income_limit_lakh: 2.5,
    benefit: "Tuition reimbursement and maintenance allowance",
    window_text: "Applications open through 2026-12-31",
    status: "open",
    official_url: "https://scholarships.gov.in/public/schemeGuidelines/DEPDGuidelines_1.pdf"
  },
  {
    name: "Scholarship For Top Class Education For Students With Disabilities",
    state: "Andhra Pradesh; Telangana",
    categories: ["General", "BC", "EBC", "SC", "ST", "Minority"],
    levels: ["Degree", "B.Tech", "PG"],
    income_limit_lakh: 8,
    benefit: "Tuition and academic allowance",
    window_text: "Applications open through 2026-12-31",
    status: "open",
    official_url: "https://scholarships.gov.in/public/schemeGuidelines/DEPDGuidelines_1.pdf"
  },
  {
    name: "Pre Matric Scholarship For Students With Disabilities",
    state: "Andhra Pradesh; Telangana",
    categories: ["General", "BC", "EBC", "SC", "ST", "Minority"],
    levels: ["Pre-matric", "School"],
    income_limit_lakh: 2.5,
    benefit: "Scholarship and disability allowance",
    window_text: "Applications closed 2026-10-31",
    status: "closed",
    official_url: "https://scholarships.gov.in/public/schemeGuidelines/DEPDGuidelines_1.pdf"
  },
  {
    name: "National Means Cum Merit Scholarship",
    state: "Andhra Pradesh; Telangana",
    categories: ["General", "BC", "EBC", "SC", "ST", "Minority"],
    levels: ["School"],
    income_limit_lakh: 3.5,
    benefit: "INR 12,000 per year",
    window_text: "Student applications open through 2026-12-31; institute verification closed 2026-11-30",
    status: "check",
    official_url: "https://scholarships.gov.in/public/schemeGuidelines/NMMSSGuidelines.pdf"
  },
  {
    name: "Central Sector Scholarship Of Top Class Education For SC Students",
    state: "Andhra Pradesh; Telangana",
    categories: ["SC"],
    levels: ["Degree", "B.Tech", "PG"],
    income_limit_lakh: 8,
    benefit: "Tuition and academic allowance",
    window_text: "Applications closed 2026-12-11",
    status: "closed",
    official_url: "https://scholarships.gov.in/public/schemeGuidelines/Top_Class_Education_Scheme_2018.pdf"
  }
];
