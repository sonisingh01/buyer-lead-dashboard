import { useState } from "react";
import { PageHeader, Notice, Badge } from "../components.jsx";
import { templates } from "../data.js";
import { addDays } from "../utils.js";

// Replace {{name}}, {{company}} ... with the lead's real values
function fillTemplate(text, lead) {
  return text.replaceAll("{{name}}", lead.contact).replaceAll("{{company}}", lead.company).replaceAll("{{product}}", lead.product).replaceAll("{{city}}", lead.city);
}

export default function Outreach({ leads, setLeads, log }) {
  const [subject, setSubject] = useState(templates[0].subject);
  const [body, setBody] = useState(templates[0].body);
  const [selectedIds, setSelectedIds] = useState([]);

  // Only qualified B2B buyers with a valid email can be contacted
  const recipients = leads.filter((l) => l.type === "B2B" && l.emailStatus === "valid" && !l.sent);
  const sentLeads = leads.filter((l) => l.sent);

  function chooseTemplate(e) {
    const t = templates.find((x) => x.name === e.target.value);
    setSubject(t.subject);
    setBody(t.body);
  }

  function toggle(id) {
    setSelectedIds(selectedIds.includes(id) ? selectedIds.filter((x) => x !== id) : [...selectedIds, id]);
  }

  function sendSimulated() {
    setLeads(leads.map((l) => (selectedIds.includes(l.id) ? { ...l, sent: true, followUpDate: addDays(5), followUpDone: false } : l)));
    log(`Simulated sending ${selectedIds.length} email(s)`);
    setSelectedIds([]);
  }

  function markFollowUpDone(id) {
    setLeads(leads.map((l) => (l.id === id ? { ...l, followUpDone: true } : l)));
    log("Follow-up marked as done");
  }

  const preview = recipients.find((l) => selectedIds.includes(l.id));

  return (
    <>
      <PageHeader title="Email Outreach" subtitle="Step 4: contact qualified buyers and track follow-ups" />
      <Notice text="Simulated: no email is really sent. Connect the Gmail API later to send for real." />
      <div className="grid-2">
        <div className="card">
          <h3>Compose</h3>
          <label>Template<select onChange={chooseTemplate}>{templates.map((t) => <option key={t.name}>{t.name}</option>)}</select></label>
          <label>Subject<input value={subject} onChange={(e) => setSubject(e.target.value)} /></label>
          <label>Message<textarea rows="8" value={body} onChange={(e) => setBody(e.target.value)} /></label>
          {preview && <div className="preview"><strong>Preview for {preview.company}:</strong><p><b>{fillTemplate(subject, preview)}</b></p><pre>{fillTemplate(body, preview)}</pre></div>}
          <button className="btn" disabled={selectedIds.length === 0} onClick={sendSimulated}>Send to {selectedIds.length} selected (simulated)</button>
        </div>
        <div className="card">
          <h3>Recipients (qualified B2B + valid email)</h3>
          {recipients.length === 0 && <p>No eligible recipients. Validate and classify leads first.</p>}
          {recipients.map((l) => (
            <label className="check" key={l.id}><input type="checkbox" checked={selectedIds.includes(l.id)} onChange={() => toggle(l.id)} /> {l.company} <small>{l.email}</small></label>
          ))}
        </div>
      </div>
      <div className="card table-wrap">
        <h3>Follow-up tracking</h3>
        <table>
          <thead><tr><th>Company</th><th>Follow up on</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {sentLeads.map((l) => (
              <tr key={l.id}><td>{l.company}</td><td>{l.followUpDate}</td><td><Badge text={l.followUpDone ? "Done" : "Pending"} /></td>
                <td>{!l.followUpDone && <button className="btn small ghost" onClick={() => markFollowUpDone(l.id)}>Mark done</button>}</td></tr>
            ))}
            {sentLeads.length === 0 && <tr><td colSpan="4">No emails sent yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
