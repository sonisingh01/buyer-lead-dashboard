import { useState, useEffect } from "react";
import { sampleLeads, sampleActivity } from "./data.js";
import Overview from "./pages/Overview.jsx";
import Discovery from "./pages/Discovery.jsx";
import Leads from "./pages/Leads.jsx";
import Validation from "./pages/Validation.jsx";
import Classification from "./pages/Classification.jsx";
import Outreach from "./pages/Outreach.jsx";
import Sources from "./pages/Sources.jsx";
import Database from "./pages/Database.jsx";

const pages = [
  ["Overview", Overview], ["Buyer Discovery", Discovery], ["Leads", Leads], ["Email Validation", Validation],
  ["AI Classification", Classification], ["Email Outreach", Outreach], ["Research Sources", Sources], ["Database", Database],
];

// Read saved data from the browser (localStorage), or use the sample data.
function loadSaved(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [pageName, setPageName] = useState("Overview");
  const [leads, setLeads] = useState(() => loadSaved("leads", sampleLeads));
  const [activity, setActivity] = useState(() => loadSaved("activity", sampleActivity));

  // Every time leads or activity change, save them again.
  useEffect(() => localStorage.setItem("leads", JSON.stringify(leads)), [leads]);
  useEffect(() => localStorage.setItem("activity", JSON.stringify(activity)), [activity]);

  function log(text) {
    setActivity((old) => [{ time: new Date().toLocaleString(), text }, ...old].slice(0, 50));
  }

  const CurrentPage = pages.find((p) => p[0] === pageName)[1];
  const shared = { leads, setLeads, activity, setActivity, log };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo">BuyerFinder</div>
        <nav>
          {pages.map(([name]) => (
            <button key={name} className={name === pageName ? "nav active" : "nav"} onClick={() => setPageName(name)}>{name}</button>
          ))}
        </nav>
      </aside>
      <main className="content"><CurrentPage {...shared} /></main>
    </div>
  );
}
