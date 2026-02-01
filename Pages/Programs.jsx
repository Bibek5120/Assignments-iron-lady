import { useEffect, useState } from "react";

export default function Programs() {
  const [programs, setPrograms] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchPrograms = () => {
    fetch("http://localhost:5000/programs")
      .then(res => res.json())
      .then(setPrograms);
  };

  useEffect(fetchPrograms, []);

  const addProgram = async () => {
    if (!name) return;

    await fetch("http://localhost:5000/programs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        duration: "4–6 months",
        level: "Intermediate",
        status: "Active",
        description: "Career-focused program",
      }),
    });

    setName("");
    fetchPrograms();
  };

  const updateProgram = async (id) => {
    await fetch(`http://localhost:5000/programs/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    setEditingId(null);
    setName("");
    fetchPrograms();
  };

  const deleteProgram = async (id) => {
    await fetch(`http://localhost:5000/programs/${id}`, {
      method: "DELETE",
    });
    fetchPrograms();
  };

  return (
    <div>
      <h3>📘 Programs (CRUD)</h3>

      <input
        placeholder="Program name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {editingId ? (
        <button onClick={() => updateProgram(editingId)}>Update</button>
      ) : (
        <button onClick={addProgram}>Add</button>
      )}

      <ul>
        {programs.map((p) => (
          <li key={p._id}>
            {p.name}{" "}
            <button onClick={() => {
              setEditingId(p._id);
              setName(p.name);
            }}>
              Edit
            </button>{" "}
            <button onClick={() => deleteProgram(p._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
