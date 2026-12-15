import { PageHeader, Notice, Badge } from "../components.jsx";
import { classifyLead } from "../utils.js";

export default function Classification({ leads, setLeads, log }) {
  function classifyOne(lead) {
    const result = classifyLead(lead);
    setLeads(leads.map((l) => (l.id === lead.id ? { ...l, ...result } : l)));
    log(`Classified ${lead.company} as ${result.type}`);
  }

  function classifyAll() {
    setLeads(leads.map((l) => (l.type === "Unclassified" ? { ...l, ...classifyLead(l) } : l)));
    log("Classified all unclassified leads (simulated)");
  }

  // Let the user override the result by hand
  function override(lead, type) {
    setLeads(leads.map((l) => (l.id === lead.id ? { ...l, type, reason: "Changed manually." } : l)));
  }

  return (
    <>
      <PageHeader title="AI Classification" subtitle="Step 3: decide who is a real B2B buyer" />
      <Notice text="Simulated AI: simple keyword rules in utils.js. Not Gemini. Replace classifyLead() with a Gemini API call later." />
      <div className="card toolbar"><button className="btn" onClick={classifyAll}>Classify unclassified leads</button></div>
      <div className="card table-wrap">
        <table>
          <thead><tr><th>Company</th><th>Type</th><th>Explanation</th><th>Change</th><th></th></tr></thead>
          <tbody>
            {leads.map((l) => (
              <tr key={l.id}><td>{l.company}</td><td><Badge text={l.type} /></td><td>{l.reason || "Not classified yet"}</td>
                <td><select value={l.type} onChange={(e) => override(l, e.target.value)}><option>B2B</option><option>B2C</option><option>Irrelevant</option><option>Unclassified</option></select></td>
                <td><button className="btn small ghost" onClick={() => classifyOne(l)}>Classify</button></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
