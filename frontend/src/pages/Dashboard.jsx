import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "../api/axiosInstance";
import { useState } from "react";
import TaskForm from "./TaskForm";

export default function Dashboard() {
  const qc = useQueryClient();
  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ["tasks"],
    queryFn: async () => (await axios.get("/tasks")).data
  });

  const [edit, setEdit] = useState(null);

  const del = useMutation({
    mutationFn: (id) => axios.delete(`/tasks/${id}`),
    onSuccess: () => qc.invalidateQueries(["tasks"])
  });

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>

      <TaskForm editing={edit} afterSave={() => { setEdit(null); qc.invalidateQueries(["tasks"]); }} />

      <h3>Your Tasks</h3>
      {isLoading ? "Loading..." : tasks.map((t) => (
        <div key={t._id} style={{ border: "1px solid #ddd", padding: 10, marginBottom: 10 }}>
          <h4>{t.title}</h4>
          <p>{t.description}</p>
          <button onClick={() => setEdit(t)}>Edit</button>
          <button onClick={() => del.mutate(t._id)} style={{ marginLeft: 10 }}>Delete</button>
        </div>
      ))}
    </div>
  );
}
