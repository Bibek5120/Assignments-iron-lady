import { useEffect, useState } from "react";

export default function Leads() {
  const [leads, setLeads] = useState([]);

  const fetchLeads = () => {
    fetch("http://localhost:5000/leads")
      .then(res => res.json())
      .then(setLeads);
  };

  useEffect(fetchLeads, []);

  const updateStatus = async (id, status) => {
    await fetch(`http://localhost:5000/leads/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchLeads();
  };

  const deleteLead = async (id) => {
    await fetch(`http://localhost:5000/leads/${id}`, {
      method: "DELETE",
    });
    fetchLeads();
  };

  return (
    <div>
      <h3>📗 Leads (Workflow + CRUD)</h3>

      {leads.map((l) => (
        <div key={l._id} style={{ marginBottom: "8px" }}>
          <b>{l.name}</b> — {l.status}{" "}
          <button onClick={() => updateStatus(l._id, "Contacted")}>
            Contacted
          </button>{" "}
          <button onClick={() => updateStatus(l._id, "Enrolled")}>
            Enrolled
          </button>{" "}
          <button onClick={() => deleteLead(l._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
  