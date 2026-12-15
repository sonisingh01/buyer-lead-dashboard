export function PageHeader({ title, subtitle }) {
  return (
    <div className="page-header">
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
}

export function Notice({ text }) {
  return <div className="notice">{text}</div>;
}

export function StatCard({ label, value }) {
  return (
    <div className="card stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export function Badge({ text }) {
  return <span className={"badge badge-" + text.toLowerCase()}>{text}</span>;
}

// items = [{ label: "B2B", value: 4 }]. Bar width = value / biggest value.
export function BarChart({ title, items }) {
  const biggest = Math.max(1, ...items.map((i) => i.value));
  return (
    <div className="card">
      <h3>{title}</h3>
      {items.map((item) => (
        <div className="bar-row" key={item.label}>
          <span className="bar-label">{item.label}</span>
          <div className="bar-track"><div className="bar-fill" style={{ width: (item.value / biggest) * 100 + "%" }} /></div>
          <span className="bar-value">{item.value}</span>
        </div>
      ))}
    </div>
  );
}
