const params = new URLSearchParams(location.search);
const category = params.get("category");
const income = params.get("income");
const level = params.get("level");
const state = params.get("state");

const results = category
  ? scholarships.filter(s => s.categories.includes(category))
  : scholarships;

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
for (const scholarship of results) {
  const row = document.createElement("tr");
  for (const value of [scholarship.name, scholarship.window_text, scholarship.status, scholarship.official_url]) {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.append(cell);
  }
  resultsBody.append(row);
}
