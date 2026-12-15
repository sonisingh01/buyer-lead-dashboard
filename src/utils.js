// Simple email syntax check: text@text.text (does NOT prove the mailbox exists)
export function isValidEmailSyntax(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// SIMULATED AI: keyword rules that mimic what Gemini would do later.
export function classifyLead(lead) {
  const name = lead.company.toLowerCase();
  const find = (words) => words.find((w) => name.includes(w));
  let hit = find(["plumbing", "dental", "law ", "roofing", "auto"]);
  if (hit) return { type: "Irrelevant", reason: `Simulated: name contains "${hit}", an unrelated industry.` };
  hit = find(["blog", "personal", "diy", "hobby"]);
  if (hit) return { type: "B2C", reason: `Simulated: name contains "${hit}", looks like an individual consumer.` };
  hit = find(["wholesale", "import", "supply", "distribut", "trading", "interiors", "decor", "lamp", "gift", "wellness", "living"]);
  if (hit) return { type: "B2B", reason: `Simulated: name contains "${hit}", typical of a business buyer.` };
  return { type: "Irrelevant", reason: "Simulated: no buyer-related keywords found." };
}

// SIMULATED discovery: builds fake companies from templates. No real scraping.
export function simulateSearch({ product, state, city }) {
  const where = city || "Springfield";
  const names = [`${where} ${product} Imports`, `${where} Gift & Home Wholesale`, `${product} Trading Co.`, `${where} Design Supply`];
  const sources = ["Google", "LinkedIn", "Facebook", "Business Directory"];
  return names.map((company, i) => {
    const slug = company.toLowerCase().replace(/[^a-z]/g, "");
    return { company, contact: ["Alex Moore", "Sam Young", "Chris Hill", "Pat Green"][i], email: `info@${slug}.example`, phone: `+1 555-02${i}${i}`,
      website: `www.${slug}.example`, city: where, state, country: "USA", product, source: sources[i] };
  });
}

export function addDays(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function downloadCsv(leads) {
  const cols = ["company", "contact", "email", "phone", "website", "city", "state", "product", "source", "emailStatus", "type"];
  const quote = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`;
  const rows = [cols.join(","), ...leads.map((l) => cols.map((c) => quote(l[c])).join(","))];
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([rows.join("\n")], { type: "text/csv" }));
  link.download = "leads.csv";
  link.click();
}
