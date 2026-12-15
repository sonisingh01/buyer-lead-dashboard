// ALL DATA HERE IS FICTIONAL SAMPLE DATA (domains end in .example).
function lead(id, company, contact, email, city, state, product, source, emailStatus, type, reason) {
  return { id, company, contact, email, phone: "+1 555-01" + (10 + id), website: "www." + company.toLowerCase().replace(/[^a-z]/g, "") + ".example",
    city, state, country: "USA", product, source, emailStatus, type, reason: reason || "", sent: false, followUpDate: "", followUpDone: false };
}

export const sampleLeads = [
  lead(1, "Maple & Oak Home Decor", "Emily Carter", "buyer@mapleoak.example", "Austin", "TX", "Home Decor", "Google", "valid", "B2B", "Sample: retail decor company buying in bulk."),
  lead(2, "Harbor Lamp Co.", "James Wilson", "james@harborlamp.example", "Boston", "MA", "Lamps", "LinkedIn", "valid", "B2B", "Sample: lighting distributor."),
  lead(3, "Zen Living Imports", "Priya Nair", "priya@zenliving.example", "Portland", "OR", "Singing Bowls", "Business Directory", "unverified", "Unclassified"),
  lead(4, "Brooklyn Wellness Supply", "Daniel Brooks", "daniel@brooklynwellness.example", "New York", "NY", "Singing Bowls", "Facebook", "unverified", "Unclassified"),
  lead(5, "Sunset Gift Wholesale", "Maria Lopez", "maria@sunsetgift.example", "Los Angeles", "CA", "Home Decor", "Google", "valid", "B2B", "Sample: wholesale gift supplier."),
  lead(6, "Lone Star Interiors", "Tom Reed", "tom@lonestarint.example", "Dallas", "TX", "Lamps", "LinkedIn", "unverified", "Unclassified"),
  lead(7, "Jane's Craft Blog", "Jane Miller", "jane@janescrafts.example", "Denver", "CO", "Home Decor", "Facebook", "valid", "B2C", "Sample: personal blog, not a business buyer."),
  lead(8, "City Plumbing Services", "Bob Harris", "bob@cityplumbing.example", "Chicago", "IL", "Lamps", "Business Directory", "valid", "Irrelevant", "Sample: unrelated industry."),
  lead(9, "Pacific Yoga Supply", "Anna Lee", "anna@pacificyoga", "Seattle", "WA", "Singing Bowls", "Google", "invalid", "Unclassified"),
  lead(10, "Maple & Oak Home Decor", "Emily Carter", "buyer@mapleoak.example", "Austin", "TX", "Home Decor", "LinkedIn", "valid", "Unclassified"),
];

export const sampleActivity = [{ time: "Sample", text: "Sample database loaded (fictional data)" }];

export const sources = [
  { name: "Google Search & Maps", type: "Manual", purpose: "Find companies by keyword and location, and read their contact pages." },
  { name: "LinkedIn", type: "Both", purpose: "Find purchasing managers and owners; network with buyers." },
  { name: "Facebook", type: "Automated", purpose: "Business pages that show product interest and contact details." },
  { name: "Company websites", type: "Automated", purpose: "Contact pages with emails, phone numbers and team names." },
  { name: "Business directories", type: "Automated", purpose: "Lists of businesses by category, state and city." },
  { name: "ImportYeti", type: "Manual", purpose: "Research US importers and their shipment histories." },
  { name: "ThomasNet", type: "Manual", purpose: "Directory of US industrial suppliers and buyers." },
  { name: "Yellow Pages / Yelp", type: "Manual", purpose: "Local business listings with phone numbers." },
  { name: "Chamber of Commerce", type: "Manual", purpose: "Member lists of local businesses." },
  { name: "Apollo & Lusha", type: "Manual", purpose: "Find professional emails and phone numbers." },
  { name: "Gemini AI (future)", type: "Automated", purpose: "Will classify leads as B2B, B2C or irrelevant. Currently simulated." },
  { name: "Gmail API (future)", type: "Automated", purpose: "Will send cold emails with catalogues. Currently simulated." },
];

export const templates = [
  { name: "Introduction", subject: "Handcrafted {{product}} from India for {{company}}",
    body: "Hello {{name}},\n\nWe are an Indian manufacturer of {{product}} and would love to supply {{company}}. Our catalogue is attached.\n\nBest regards,\nExport Team" },
  { name: "Follow-up", subject: "Following up: {{product}} catalogue",
    body: "Hi {{name}},\n\nJust following up on my earlier email about {{product}}. Happy to send samples to {{city}}.\n\nBest regards,\nExport Team" },
  { name: "Sample offer", subject: "Free sample of our {{product}}",
    body: "Hello {{name}},\n\nWe would like to send {{company}} a sample of our {{product}}. Please reply with a shipping address.\n\nBest regards,\nExport Team" },
];
