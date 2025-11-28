import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import axiosInstance from "../utils/axiosInstance";
function Dashboard() {
  const { user } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const loadTasks = async () => {
    try {
      const res = await axiosInstance.get("/tasks");
      setTasks(res.data.tasks);
    } catch (error) {
      console.log("Error loading tasks:", error);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);
  const handleCreateTask = async () => {
    if (!title.trim()) return alert("Task title is required");
    try {
      await axiosInstance.post("/tasks", {
        title,
        description,
      });
      setTitle("");
      setDescription("");
      loadTasks();
    } catch (error) {
      console.log("Error creating task:", error);
    }
  };
  const handleDeleteTask = async (id) => {
    try {
      await axiosInstance.delete(`/tasks/${id}`);
      loadTasks();
    } catch (error) {
      console.log("Error deleting task:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">
        Welcome, {user.fullname} 
      </h1>
      <div className="bg-white p-6 shadow-lg rounded-lg mb-8">
        <h2 className="text-2xl font-semibold mb-4">Create a New Task</h2>
        <input
          type="text"
          placeholder="Task Title"
          className="w-full p-3 border rounded mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Task Description (optional)"
          className="w-full p-3 border rounded mb-3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
        <button
          onClick={handleCreateTask}
          className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Add Task
        </button>
      </div>

      <div className="bg-white p-6 shadow-lg rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">Your Tasks</h2>

        {tasks.length === 0 ? (
          <p className="text-gray-500">No tasks yet. Create one above.</p>
        ) : (
          <ul className="space-y-3">
            {tasks.map((task) => (
              <li
                key={task._id}
                className="p-4 bg-gray-50 border rounded flex justify-between items-center"
              >
                <div>
                  <h3 className="font-bold text-lg">{task.title}</h3>
                  <p className="text-gray-600">{task.description}</p>
                </div>

                <button
                  onClick={() => handleDeleteTask(task._id)}
                  className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
export default Dashboard;
