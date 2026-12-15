import { PageHeader } from "../components.jsx";
import { sources } from "../data.js";

export default function Sources() {
  return (
    <>
      <PageHeader title="Research Sources" subtitle="Where buyers can be found (automated and manual approaches)" />
      <div className="grid-3">
        {sources.map((s) => (
          <div className="card" key={s.name}>
            <span className="tag">{s.type}</span>
            <h3>{s.name}</h3>
            <p>{s.purpose}</p>
          </div>
        ))}
      </div>
    </>
  );
}
