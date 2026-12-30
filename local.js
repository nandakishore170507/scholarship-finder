const params = new URLSearchParams(location.search);
const category = params.get("category");
const income = params.get("income");
const level = params.get("level");
const state = params.get("state");

let results = category
  ? scholarships.filter(s => s.categories.includes(category))
  : scholarships;

if (income !== null && income !== "" && !isNaN(Number(income))) {
  results = results.filter(s => s.income_limit_lakh == null || Number(income) / 100000 <= s.income_limit_lakh);
}

if (state) {
  results = results.filter(s => s.state === state || s.state === "India");
}

if (level) {
  results = results.filter(s => s.levels.includes(level));
}

const displayCategory = {
  general: "General",
  bc: "BC",
  ebc: "EBC",
  sc: "SC",
  st: "ST",
  minority: "Minority"
}[category] ?? category ?? "Not provided";
const displayLevel = {
  diploma: "Diploma",
  degree: "Degree",
  btech: "B.Tech",
  pg: "PG",
  other: "Other"
}[level] ?? level ?? "Not provided";
const displayState = {
  "andhra-pradesh": "Andhra Pradesh",
  telangana: "Telangana"
}[state] ?? state ?? "Not provided";
const displayIncome = income ?? "Not provided";

console.log("Category:", displayCategory, "Income:", displayIncome, "Course:", displayLevel, "State:", displayState);

document.querySelector("#search-summary").textContent = `Category: ${displayCategory}, Income: ${displayIncome}, Course: ${displayLevel}, State: ${displayState}`;

document.querySelector("#results-count").textContent = `${results.length} scholarship${results.length === 1 ? "" : "s"} found.`;

const resultsBody = document.querySelector("#results");
if (results.length === 0) {
  const row = document.createElement("tr");
  const cell = document.createElement("td");
  cell.colSpan = 4;
  cell.textContent = "No scholarships found. Try changing your answers.";
  row.append(cell);
  resultsBody.append(row);
}

for (const scholarship of results) {
  const row = document.createElement("tr");

  const nameCell = document.createElement("td");
  const name = document.createElement("strong");
  name.textContent = scholarship.name;
  const benefit = document.createElement("div");
  benefit.textContent = scholarship.benefit;
  nameCell.append(name, benefit);
  row.append(nameCell);

  const windowCell = document.createElement("td");
  windowCell.textContent = scholarship.window_text;
  row.append(windowCell);

  const statusCell = document.createElement("td");
  const badge = document.createElement("span");
  badge.className = `badge ${scholarship.status}`;
  badge.textContent = scholarship.status[0].toUpperCase() + scholarship.status.slice(1);
  statusCell.append(badge);
  row.append(statusCell);

  const linkCell = document.createElement("td");
  const link = document.createElement("a");
  const officialUrl = scholarship.official_url;
  link.href = /^https?:\/\//i.test(officialUrl) ? officialUrl : "#";
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "Official site";
  linkCell.append(link);
  row.append(linkCell);

  resultsBody.append(row);
}
