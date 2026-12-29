const params = new URLSearchParams(location.search);
const category = params.get("category");
const income = params.get("income");
const level = params.get("level");
const state = params.get("state");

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
