import React, { useEffect, useState } from "react";

// ---------------- TYPES ----------------
type Person = {
  id: number;
  lastName: string;
  firstName: string;
  address: string;
};

type FormState = {
  lastName: string;
  firstName: string;
  address: string;
};

const API_URL = "http://localhost:5107/api/People";

export default function PersonList() {
  const [people, setPeople] = useState<Person[]>([]);
  const [form, setForm] = useState<FormState>({
    lastName: "",
    firstName: "",
    address: "",
  });

  const [editId, setEditId] = useState<number | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  // ---------------- LOAD ----------------
  const loadPeople = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setPeople(data);
    } catch (err) {
      console.log("Load error", err);
    }
  };

  useEffect(() => {
    loadPeople();
  }, []);

  // ---------------- INPUT ----------------
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ---------------- VALIDATION ----------------
  const isValid = () => {
    return (
      form.lastName.trim() !== "" &&
      form.firstName.trim() !== "" &&
      form.address.trim() !== ""
    );
  };

  // ---------------- SUBMIT (CREATE / UPDATE) ----------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValid()) {
      alert("All fields are required");
      return;
    }

    try {
      if (editId === null) {
        // CREATE
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      } else {
        // UPDATE
        await fetch(`${API_URL}/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: editId,
            ...form,
          }),
        });
      }

      setForm({ lastName: "", firstName: "", address: "" });
      setEditId(null);
      loadPeople();
    } catch (err) {
      console.log("Save error", err);
    }
  };

  // ---------------- EDIT ----------------
  const handleEdit = (p: Person) => {
    setForm({
      lastName: p.lastName,
      firstName: p.firstName,
      address: p.address,
    });
    setEditId(p.id);
  };

  // ---------------- DELETE ----------------
  const confirmDelete = (id: number) => {
    setDeleteId(id);
  };

  const handleDelete = async () => {
    if (deleteId === null) return;

    try {
      await fetch(`${API_URL}/${deleteId}`, {
        method: "DELETE",
      });

      setDeleteId(null);
      loadPeople();
    } catch (err) {
      console.log("Delete error", err);
    }
  };

  // ---------------- UI ----------------
  return (
    <div className="page">

      {/* CINEMATIC BACKGROUND */}
      <div className="bg"></div>


      {/* FORM */}
      <form className="form" onSubmit={handleSubmit}>
        <input
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={handleChange}
        />

        <input
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={handleChange}
        />

        <input
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />

        <div className="btn-group">
          <button type="submit">
            {editId === null ? "Add Person" : "Update Person"}
          </button>

          {editId !== null && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setForm({ lastName: "", firstName: "", address: "" });
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* TABLE */}
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Last Name</th>
            <th>First Name</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {people.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.lastName}</td>
              <td>{p.firstName}</td>
              <td>{p.address}</td>
              <td>
                <button onClick={() => handleEdit(p)}>Edit</button>
                <button onClick={() => confirmDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* DELETE MODAL */}
      {deleteId !== null && (
        <div className="modalOverlay">
          <div className="modal">
            <h2>Confirm Delete</h2>
            <p>Are you sure you want to delete this record?</p>

            <div className="modalButtons">
              <button
                className="cancelBtn"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>

              <button className="confirmBtn" onClick={handleDelete}>
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}