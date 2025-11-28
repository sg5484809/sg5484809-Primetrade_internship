export default function TaskCard({ task, onUpdate, onDelete }) {
  return (
    <div className="p-4 bg-white shadow-md rounded-md flex justify-between items-center mb-3">
      <div>
        <h3 className="font-bold text-lg">{task.title}</h3>
        <p className="text-gray-600">{task.description}</p>
      </div>

      <div className="space-x-2">
        <button
          onClick={() => onUpdate(task)}
          className="px-3 py-1 bg-blue-500 text-white rounded"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(task._id)}
          className="px-3 py-1 bg-red-500 text-white rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
