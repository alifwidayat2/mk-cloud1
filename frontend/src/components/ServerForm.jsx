import { useEffect, useState } from "react";
import api from "../services/api";

function ServerForm({ editingTask, setEditingTask, loadTasks }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Running");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || "");
      setDescription(editingTask.description || "");
      setStatus(editingTask.status || "Running");
    } else {
      setTitle("");
      setDescription("");
      setStatus("Running");
    }
  }, [editingTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask.id}`, {
          title,
          description,
          status
        });
        setEditingTask(null);
      } else {
        await api.post("/tasks", {
          title,
          description,
          status
        });
      }
      setTitle("");
      setDescription("");
      setStatus("Running");
      loadTasks();
    } catch (error) {
      console.error("Gagal menyimpan data :", error);
    }
  };

  return (
    <div className="card shadow mt-4">
      <div className="card-header">
        <h5>
          {editingTask ? "Edit Server" : "Tambah Server"}
        </h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Nama Server / Task</label>
            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label>Deskripsi</label>
            <textarea
              className="form-control"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label>Status</label>
            <select
              className="form-control"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Running">Running</option>
              <option value="Stopped">Stopped</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>
          <button
            type="submit"
            className="btn btn-primary me-2"
          >
            {editingTask ? "Update" : "Simpan"}
          </button>
          {editingTask && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setEditingTask(null)}
            >
              Batal
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default ServerForm;
