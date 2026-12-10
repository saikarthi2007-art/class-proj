import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../component/api";

const STATUS_OPTIONS = ["Pending", "In Progress", "Completed"];

const STATUS_BADGE_CLASSES = {
  Pending: "bg-amber-100 text-amber-800",
  "In Progress": "bg-blue-100 text-blue-800",
  Completed: "bg-green-100 text-green-800",
};

const INITIAL_FORM = {
  taskName: "",
  description: "",
  assignedPerson: "",
  dueDate: "",
  status: "Pending",
};

function Task() {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [filterStatus, setFilterStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const token = localStorage.getItem("token");

  const getAuthConfig = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  useEffect(() => {
    const fetchTasks = async () => {
      if (!localStorage.getItem("token")) {
        setError("Please log in to view and manage your tasks.");
        setLoading(false);
        return;
      }

      try {
        const response = await API.get("/api/tasks", getAuthConfig());
        if (response.data.success) {
          setTasks(response.data.data || []);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load tasks.");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    if (!localStorage.getItem("token")) {
      setError("Please log in to add tasks.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await API.post("/api/tasks", formData, getAuthConfig());
      if (response.data.success) {
        setTasks((prev) => [response.data.data, ...prev]);
        setFormData(INITIAL_FORM);
        setSuccessMessage("Task added successfully.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add task.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    setError("");
    setSuccessMessage("");

    try {
      const response = await API.patch(
        `/api/tasks/${taskId}`,
        { status: newStatus },
        getAuthConfig()
      );
      if (response.data.success) {
        setTasks((prev) =>
          prev.map((task) => (task._id === taskId ? response.data.data : task))
        );
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update task status.");
    }
  };

  const handleDelete = async (taskId) => {
    setError("");
    setSuccessMessage("");

    try {
      const response = await API.delete(`/api/tasks/${taskId}`, getAuthConfig());
      if (response.data.success) {
        setTasks((prev) => prev.filter((task) => task._id !== taskId));
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete task.");
    }
  };

  const totalCount = tasks.length;
  const pendingCount = tasks.filter((task) => task.status === "Pending").length;
  const inProgressCount = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;
  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;
  const progressPercent =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const filteredTasks =
    filterStatus === "All"
      ? tasks
      : tasks.filter((task) => task.status === filterStatus);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-400 to-black p-4 md:p-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-6">
        {/* Header & Progress Overview */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.3)]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
            <div>
              <h1 className="font-bold text-2xl text-gray-900">Task Manager</h1>
              <p className="text-sm text-gray-500">
                Create, assign, and track your project tasks
              </p>
            </div>
            <Link
              to="/dashboard"
              className="text-sm font-semibold text-red-600 hover:text-red-700"
            >
              Back to Dashboard
            </Link>
          </div>

          {/* Task Counts */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
              <p className="text-xs font-medium text-gray-500 uppercase">
                Total Tasks
              </p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {totalCount}
              </p>
            </div>
            <div className="border border-amber-200 rounded-lg p-4 bg-amber-50">
              <p className="text-xs font-medium text-amber-700 uppercase">
                Pending
              </p>
              <p className="text-2xl font-bold text-amber-900 mt-1">
                {pendingCount}
              </p>
            </div>
            <div className="border border-blue-200 rounded-lg p-4 bg-blue-50">
              <p className="text-xs font-medium text-blue-700 uppercase">
                In Progress
              </p>
              <p className="text-2xl font-bold text-blue-900 mt-1">
                {inProgressCount}
              </p>
            </div>
            <div className="border border-green-200 rounded-lg p-4 bg-green-50">
              <p className="text-xs font-medium text-green-700 uppercase">
                Completed
              </p>
              <p className="text-2xl font-bold text-green-900 mt-1">
                {completedCount}
              </p>
            </div>
          </div>

          {/* Overall Progress Bar */}
          <div>
            <div className="flex items-center justify-between text-sm font-medium text-gray-700 mb-2">
              <span>Overall Progress</span>
              <span>
                {completedCount} of {totalCount} completed ({progressPercent}%)
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-red-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-xl flex items-center justify-between gap-4">
            <span className="text-sm font-medium">{error}</span>
            {!token && (
              <Link
                to="/"
                className="text-sm font-semibold underline text-red-700 shrink-0"
              >
                Go to Login
              </Link>
            )}
          </div>
        )}

        {successMessage && (
          <div className="bg-green-50 border border-green-300 text-green-700 px-4 py-3 rounded-xl text-sm font-medium">
            {successMessage}
          </div>
        )}

        {/* Add Task Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 md:p-8 rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.3)] flex flex-col gap-4"
        >
          <h2 className="font-bold text-xl text-gray-900">Add New Task</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Task Name
              </label>
              <input
                type="text"
                name="taskName"
                value={formData.taskName}
                onChange={handleChange}
                placeholder="Enter task name"
                required
                className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Assigned Person
              </label>
              <input
                type="text"
                name="assignedPerson"
                value={formData.assignedPerson}
                onChange={handleChange}
                placeholder="Enter assignee name"
                required
                className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Due Date
              </label>
              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-red-500 bg-white"
              >
                {STATUS_OPTIONS.map((statusOption) => (
                  <option key={statusOption} value={statusOption}>
                    {statusOption}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description"
              rows={3}
              className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-red-500"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full md:w-auto md:self-end bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg transition cursor-pointer disabled:opacity-60"
          >
            {submitting ? "Adding Task..." : "ADD TASK"}
          </button>
        </form>

        {/* Task List */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.3)]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <h2 className="font-bold text-xl text-gray-900">Tasks</h2>

            <div className="flex flex-wrap gap-2">
              {["All", ...STATUS_OPTIONS].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilterStatus(tab)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                    filterStatus === tab
                      ? "bg-red-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <p className="text-center text-gray-500 py-8">Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              No tasks found. Add a task above to get started.
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              {filteredTasks.map((task) => (
                <div
                  key={task._id}
                  className="border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 hover:border-gray-300 transition"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-semibold text-lg text-gray-900">
                        {task.taskName}
                      </h3>
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          STATUS_BADGE_CLASSES[task.status] ||
                          "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {task.status}
                      </span>
                    </div>

                    {task.description && (
                      <p className="text-sm text-gray-600 mb-2">
                        {task.description}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                      <span>
                        <strong className="text-gray-700">Assigned to:</strong>{" "}
                        {task.assignedPerson}
                      </span>
                      <span>
                        <strong className="text-gray-700">Due:</strong>{" "}
                        {task.dueDate
                          ? new Date(task.dueDate).toLocaleDateString(
                              undefined,
                              { timeZone: "UTC" }
                            )
                          : "N/A"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      aria-label={`Status for ${task.taskName}`}
                      value={task.status}
                      onChange={(e) =>
                        handleStatusChange(task._id, e.target.value)
                      }
                      className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-red-500 bg-white"
                    >
                      {STATUS_OPTIONS.map((statusOption) => (
                        <option key={statusOption} value={statusOption}>
                          {statusOption}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => handleDelete(task._id)}
                      className="px-3 py-1.5 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Task;
