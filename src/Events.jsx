import { useState } from "react";

// Types are worked out from the event name. Edit these patterns to reclassify.
const TYPES = [
  ["Workshop", /workshop|bootcamp/i],
  ["Competition", /hackathon|contest|expo/i],
  ["Cultural", /cultural|flashmob|ethnic/i],
];
const typeOf = (name) => TYPES.find(([, re]) => re.test(name))?.[0] ?? "Other";

const Chips = ({ label, options, value, onChange }) => (
  <div className="tabs" role="group" aria-label={label}>
    {["All", ...options].map((o) => <button key={o} className={o === value ? "active" : ""} aria-pressed={o === value} onClick={() => onChange(o)}>{o === "All" ? `All ${label}` : o}</button>)}
  </div>
);

export default function Events({ years }) {
  const [year, setYear] = useState("All");
  const [type, setType] = useState("All");
  const all = Object.entries(years).flatMap(([y, t]) => t.rows.map(([name, date]) => ({ name, date, year: y, type: typeOf(name) })));
  const shown = all.filter((e) => (year === "All" || e.year === year) && (type === "All" || e.type === type));
  return (
    <div>
      <Chips label="years" options={Object.keys(years)} value={year} onChange={setYear} />
      <Chips label="types" options={[...TYPES.map(([t]) => t), "Other"]} value={type} onChange={setType} />
      <p role="status">Showing {shown.length} of {all.length} events</p>
      <div className="events">
        {shown.map((e) => <article key={e.year + e.name}><span data-type={e.type}>{e.type}</span><b>{e.name}</b><small>{e.date} · {e.year}</small></article>)}
      </div>
      {!shown.length && <p>No events match. Choose another year or type.</p>}
    </div>
  );
}