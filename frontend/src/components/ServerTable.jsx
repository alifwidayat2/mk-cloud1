import api from "../services/api";

function badge(status) {
  if (status === "Running") {
    return "success";
  }
  if (status === "Stopped") {
    return "danger";
  }
  return "warning";
}

function ServerTable({ tasks, loading, onEdit, loadTasks }) {
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus data ini?"
    );
    if (!confirmDelete) return;

    try {
      await api.delete(`/tasks/${id}`);
      loadTasks();
    } catch (error) {
      console.error("Gagal menghapus data :", error);
    }
  };

  return (
    <div className="card shadow mt-4">
      <div className="card-header">
        <h5>Server / Task List</h5>
      </div>
      <div className="card-body">
        {loading ? (
          <p>Loading data...</p>
        ) : (
          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nama</th>
                <th>Deskripsi</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {tasks.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center">
                    Tidak ada data
                  </td>
                </tr>
              ) : (
                tasks.map((task) => (
                  <tr key={task.id}>
                    <td>{task.id}</td>
                    <td>{task.title}</td>
                    <td>{task.description}</td>
                    <td>
                      <span className={`badge bg-${badge(task.status)}`}>
                        {task.status || "Running"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => onEdit(task)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(task.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ServerTable;
