import { PageHeader, Notice, Badge } from "../components.jsx";
import { isValidEmailSyntax } from "../utils.js";

export default function Validation({ leads, setLeads, log }) {
  function checkOne(lead) {
    const status = isValidEmailSyntax(lead.email) ? "valid" : "invalid";
    setLeads(leads.map((l) => (l.id === lead.id ? { ...l, emailStatus: status } : l)));
    log(`Checked ${lead.email}: ${status}`);
  }

  function checkAll() {
    setLeads(leads.map((l) => ({ ...l, emailStatus: isValidEmailSyntax(l.email) ? "valid" : "invalid" })));
    log("Checked all emails (syntax only)");
  }

  return (
    <>
      <PageHeader title="Email Validation" subtitle="Step 2: separate usable emails from bad ones" />
      <Notice text="Only the SYNTAX is checked (like name@domain.com). It cannot tell if the mailbox really exists. A real verification API can be added later." />
      <div className="card toolbar"><button className="btn" onClick={checkAll}>Check all emails</button></div>
      <div className="card table-wrap">
        <table>
          <thead><tr><th>Email</th><th>Company</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {leads.map((l) => (
              <tr key={l.id}><td>{l.email}</td><td>{l.company}</td><td><Badge text={l.emailStatus} /></td>
                <td><button className="btn small ghost" onClick={() => checkOne(l)}>Check</button></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
