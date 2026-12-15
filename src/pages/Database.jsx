import { PageHeader, StatCard } from "../components.jsx";
import { sampleLeads, sampleActivity } from "../data.js";

export default function Database({ leads, setLeads, activity, setActivity, log }) {
  // A lead is a duplicate if an earlier lead has the same email or company name.
  const seenEmails = [];
  const seenCompanies = [];
  const duplicates = [];
  leads.forEach((l) => {
    const email = l.email.toLowerCase();
    const company = l.company.toLowerCase();
    if (seenEmails.includes(email) || seenCompanies.includes(company)) duplicates.push(l);
    seenEmails.push(email);
    seenCompanies.push(company);
  });

  function removeDuplicates() {
    setLeads(leads.filter((l) => !duplicates.includes(l)));
    log(`Removed ${duplicates.length} duplicate lead(s)`);
  }

  function resetSampleData() {
    if (!window.confirm("Replace all data with the original sample data?")) return;
    setLeads(sampleLeads);
    setActivity(sampleActivity);
  }

  return (
    <>
      <PageHeader title="Database Management" subtitle="Stored leads, duplicates and activity history" />
      <div className="grid-4">
        <StatCard label="Stored leads" value={leads.length} />
        <StatCard label="Duplicates found" value={duplicates.length} />
      </div>
      <div className="card toolbar">
        <button className="btn" disabled={duplicates.length === 0} onClick={removeDuplicates}>Remove duplicates</button>
        <button className="btn ghost" onClick={resetSampleData}>Reset sample data</button>
        <small>Data is saved in this browser (localStorage). A MongoDB backend can replace it later.</small>
      </div>
      {duplicates.length > 0 && <div className="card"><h3>Duplicate records</h3>{duplicates.map((d) => <p key={d.id}>{d.company} ({d.email})</p>)}</div>}
      <div className="card">
        <h3>Activity history</h3>
        {activity.map((a, i) => <p className="activity" key={i}><small>{a.time}</small> {a.text}</p>)}
      </div>
    </>
  );
}
