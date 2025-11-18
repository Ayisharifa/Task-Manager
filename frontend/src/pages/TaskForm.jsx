import { useState, useEffect } from "react";
import axios from "../api/axiosInstance";

export default function TaskForm({ editing, afterSave }) {
  const [form, setForm] = useState({ title: "", description: "", status: "pending" });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  const submit = async (e) => {
    e.preventDefault();
    if (editing) {
      await axios.put(`/tasks/${editing._id}`, form);
    } else {
      await axios.post("/tasks", form);
    }
    afterSave();
    setForm({ title: "", description: "", status: "pending" });
  };

  return (
    <form onSubmit={submit}>
      <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
      <br />
      <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      <br />
      <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>
      <br />
      <button>{editing ? "Update" : "Create"} Task</button>
    </form>
  );
}
