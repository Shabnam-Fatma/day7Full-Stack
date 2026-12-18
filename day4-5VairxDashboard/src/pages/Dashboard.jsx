import { useState, useEffect } from "react";
import {
  createTask,
  deleteTask,
  listTasks,
  updateTask,
} from "../services/taskService";

import AppSidebar from "../components/AppSidebar";
import PageHeader from "../components/PageHeader";
import Topbar from "../components/Topbar";
import TaskTable from "../components/TaskTable";
import SearchInput from "../components/SearchInput";
import EmptyState from "../components/EmptyState";
import StatCard from "../components/StatCard";

function Dashboard() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [tasks, setTasks] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newTask, setNewTask] = useState({
    title: "",
    owner: "",
    dueDate: "",
    priority: "Medium",
    status: "Open",
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const resetForm = () => {
    setNewTask({
      title: "",
      owner: "",
      dueDate: "",
      priority: "Medium",
      status: "Open",
    });

    setEditingTaskId(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setNewTask((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
    ...newTask,
    due_date: newTask.dueDate,
  };

  delete payload.dueDate;

    try {
      if (editingTaskId !== null) {
        const updatedTask = await updateTask(editingTaskId, payload);

        setTasks((prevTasks) =>
          prevTasks.map((task) =>
            task.id === editingTaskId ? updatedTask : task
          )
        );
      } else {
        const createdTask = await createTask(payload);

        setTasks((prevTasks) => [...prevTasks, createdTask]);
      }

      resetForm();
      setIsModalOpen(false);
    } catch (error) {
      console.error("Save failed:", error);
      alert("Unable to save task. Please try again.");
    }
  };

  useEffect(() => {
    async function getTasks() {
      try {
        setIsLoading(true);
        setError("");

        const data = await listTasks();
        setTasks(data);
      } catch (error) {
        setError("Unable to load tasks. Please try again.");
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }

    getTasks();
  }, [retryCount]);

  const handleEdit = (task) => {
    setEditingTaskId(task.id);

    setNewTask({
      title: task.title,
      owner: task.owner,
      dueDate: task.due_date
      ? task.due_date.slice(0, 10)
      : "",
      priority: task.priority,
      status: task.status,
    });

    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await deleteTask(id);

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task.id !== id)
      );
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Unable to delete task. Please try again.");
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.owner ?? "").toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const blockedTasks = tasks.filter(
    (task) => task.status === "Blocked"
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <AppSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0">
        <Topbar onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="p-6">
          <PageHeader
            onCreateTask={() => {
              resetForm();
              setIsModalOpen(true);
            }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatCard
              title="Total tasks"
              count={totalTasks}
              description="All team tasks"
            />

            <StatCard
              title="Completed"
              count={completedTasks}
              description="Tasks completed"
            />

            <StatCard
              title="In progress"
              count={inProgressTasks}
              description="Currently active"
            />

            <StatCard
              title="Blocked"
              count={blockedTasks}
              description="Need attention"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 my-6">
            <SearchInput
              search={search}
              setSearch={setSearch}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border rounded-lg px-3 py-2"
              aria-label="Filter tasks by status"
            >
              <option value="All">All tasks</option>
              <option value="Completed">Completed</option>
              <option value="In Progress">In Progress</option>
              <option value="Blocked">Blocked</option>
            </select>
          </div>

          {isLoading ? (
            <p className="text-center py-10">
              Loading tasks...
            </p>
          ) : error ? (
            <div className="text-center py-10">
              <p className="text-red-500 mb-3">{error}</p>

              <button
                onClick={() => setRetryCount((prev) => prev + 1)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
              >
                Retry
              </button>
            </div>
          ) : filteredTasks.length > 0 ? (
            <TaskTable
              tasks={filteredTasks}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ) : (
            <EmptyState />
          )}
        </main>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">

            <h2 className="text-xl font-bold mb-5">
              {editingTaskId !== null
                ? "Edit task"
                : "Create new task"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="title"
                value={newTask.title}
                onChange={handleInputChange}
                placeholder="Task title"
                required
                className="w-full border p-2 rounded-lg"
              />

              <input
                type="text"
                name="owner"
                value={newTask.owner}
                onChange={handleInputChange}
                placeholder="Owner name"
                className="w-full border p-2 rounded-lg"
              />

              <input
                type="date"
                name="dueDate"
                value={newTask.dueDate}
                onChange={handleInputChange}
                className="w-full border p-2 rounded-lg"
              />

              <select
                name="priority"
                value={newTask.priority}
                onChange={handleInputChange}
                className="w-full border p-2 rounded-lg"
              >
                <option value="Medium">Medium priority</option>
                <option value="High">High priority</option>
                <option value="Low">Low priority</option>
              </select>

              <select
                name="status"
                value={newTask.status}
                onChange={handleInputChange}
                className="w-full border p-2 rounded-lg"
              >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Blocked">Blocked</option>
              </select>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    resetForm();
                  }}
                  className="px-4 py-2 border rounded-lg"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
                >
                  {editingTaskId !== null
                    ? "Update Task"
                    : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
