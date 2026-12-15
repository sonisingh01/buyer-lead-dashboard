import { PageHeader, StatCard, BarChart, Notice } from "../components.jsx";

function countBy(leads, field, values) {
  return values.map((v) => ({ label: v, value: leads.filter((l) => l[field] === v).length }));
}

export default function Overview({ leads, activity }) {
  const sent = leads.filter((l) => l.sent);
  const pending = sent.filter((l) => !l.followUpDone);
  return (
    <>
      <PageHeader title="Overview" subtitle="Your buyer pipeline at a glance" />
      <Notice text="Sample data: all companies are fictional." />
      <div className="grid-4">
        <StatCard label="Total leads" value={leads.length} />
        <StatCard label="Qualified B2B buyers" value={leads.filter((l) => l.type === "B2B").length} />
        <StatCard label="Valid emails" value={leads.filter((l) => l.emailStatus === "valid").length} />
        <StatCard label="Emails sent (simulated)" value={sent.length} />
        <StatCard label="Pending follow-ups" value={pending.length} />
      </div>
      <div className="grid-3">
        <BarChart title="Leads by classification" items={countBy(leads, "type", ["B2B", "B2C", "Irrelevant", "Unclassified"])} />
        <BarChart title="Email status" items={countBy(leads, "emailStatus", ["valid", "invalid", "unverified"])} />
        <BarChart title="Leads by product" items={countBy(leads, "product", ["Home Decor", "Singing Bowls", "Lamps"])} />
      </div>
      <div className="card">
        <h3>Recent activity</h3>
        {activity.slice(0, 5).map((a, i) => <p className="activity" key={i}><small>{a.time}</small> {a.text}</p>)}
      </div>
    </>
  );
}
