import { useState } from "react";
import { PageHeader, Notice } from "../components.jsx";
import { simulateSearch } from "../utils.js";

export default function Discovery({ leads, setLeads, log }) {
  const [form, setForm] = useState({ product: "Home Decor", country: "USA", state: "TX", city: "Austin", buyerType: "Wholesaler" });
  const [results, setResults] = useState([]);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function search(e) {
    e.preventDefault();
    setResults(simulateSearch(form));
    log(`Simulated search: ${form.product} in ${form.city || form.state}`);
  }

  function addToLeads(result) {
    const newLead = { ...result, id: Date.now(), emailStatus: "unverified", type: "Unclassified", reason: "", sent: false, followUpDate: "", followUpDone: false };
    setLeads([newLead, ...leads]);
    setResults(results.filter((r) => r !== result));
    log(`Added ${result.company} from discovery`);
  }

  return (
    <>
      <PageHeader title="Buyer Discovery" subtitle="Step 1: search for buyers by product and location" />
      <Notice text="Simulated: results are generated locally. Real scraping (Google, LinkedIn...) would need a backend API." />
      <form className="card form-row" onSubmit={search}>
        <label>Product<select name="product" value={form.product} onChange={change}><option>Home Decor</option><option>Singing Bowls</option><option>Lamps</option></select></label>
        <label>Country<select name="country" value={form.country} onChange={change}><option>USA</option></select></label>
        <label>State<input name="state" value={form.state} onChange={change} /></label>
        <label>City<input name="city" value={form.city} onChange={change} /></label>
        <label>Buyer type<select name="buyerType" value={form.buyerType} onChange={change}><option>Wholesaler</option><option>Retailer</option><option>Importer</option><option>Interior designer</option></select></label>
        <button className="btn" type="submit">Search (simulated)</button>
      </form>
      {results.length > 0 && (
        <div className="card table-wrap">
          <table>
            <thead><tr><th>Company</th><th>Contact</th><th>Email</th><th>Source</th><th></th></tr></thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.email}><td>{r.company}</td><td>{r.contact}</td><td>{r.email}</td><td>{r.source}</td>
                  <td><button className="btn small" onClick={() => addToLeads(r)}>Add to leads</button></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
