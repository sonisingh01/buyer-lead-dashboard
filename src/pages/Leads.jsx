import { useState } from "react";
import { PageHeader, Badge } from "../components.jsx";
import { downloadCsv } from "../utils.js";

const emptyLead = { company: "", contact: "", email: "", phone: "", website: "", city: "", state: "", country: "USA", product: "Home Decor", source: "Manual", emailStatus: "unverified", type: "Unclassified", reason: "", sent: false, followUpDate: "", followUpDone: false };

export default function Leads({ leads, setLeads, log }) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [editing, setEditing] = useState(null); // the lead being added/edited, or null

  const shown = leads.filter((l) => {
    const text = (l.company + l.contact + l.email + l.city).toLowerCase();
    return text.includes(search.toLowerCase()) && (typeFilter === "All" || l.type === typeFilter) && (statusFilter === "All" || l.emailStatus === statusFilter);
  });

  function save(e) {
    e.preventDefault();
    if (editing.id) {
      setLeads(leads.map((l) => (l.id === editing.id ? editing : l)));
      log(`Edited lead ${editing.company}`);
    } else {
      setLeads([{ ...editing, id: Date.now() }, ...leads]);
      log(`Added lead ${editing.company}`);
    }
    setEditing(null);
  }

  function remove(lead) {
    if (!window.confirm(`Delete ${lead.company}?`)) return;
    setLeads(leads.filter((l) => l.id !== lead.id));
    log(`Deleted lead ${lead.company}`);
  }

  const field = (name, label) => (
    <label>{label}<input required={name === "company" || name === "email"} value={editing[name]} onChange={(e) => setEditing({ ...editing, [name]: e.target.value })} /></label>
  );

  return (
    <>
      <PageHeader title="Leads" subtitle="Manage every buyer in one table" />
      <div className="card toolbar">
        <input placeholder="Search company, contact, email, city..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}><option>All</option><option>B2B</option><option>B2C</option><option>Irrelevant</option><option>Unclassified</option></select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}><option>All</option><option>valid</option><option>invalid</option><option>unverified</option></select>
        <button className="btn" onClick={() => setEditing(emptyLead)}>+ Add lead</button>
        <button className="btn ghost" onClick={() => downloadCsv(shown)}>Export CSV</button>
      </div>
      {editing && (
        <form className="card form-row" onSubmit={save}>
          {field("company", "Company")}{field("contact", "Contact name")}{field("email", "Email")}{field("phone", "Phone")}
          {field("website", "Website")}{field("city", "City")}{field("state", "State")}{field("product", "Product")}
          <button className="btn" type="submit">Save</button>
          <button className="btn ghost" type="button" onClick={() => setEditing(null)}>Cancel</button>
        </form>
      )}
      <div className="card table-wrap">
        <table>
          <thead><tr><th>Company</th><th>Contact</th><th>Email</th><th>Location</th><th>Product</th><th>Email status</th><th>Type</th><th></th></tr></thead>
          <tbody>
            {shown.map((l) => (
              <tr key={l.id}>
                <td>{l.company}</td><td>{l.contact}</td><td>{l.email}</td><td>{l.city}, {l.state}</td><td>{l.product}</td>
                <td><Badge text={l.emailStatus} /></td><td><Badge text={l.type} /></td>
                <td className="actions"><button className="btn small ghost" onClick={() => setEditing(l)}>Edit</button><button className="btn small danger" onClick={() => remove(l)}>Delete</button></td>
              </tr>
            ))}
            {shown.length === 0 && <tr><td colSpan="8">No leads match.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
