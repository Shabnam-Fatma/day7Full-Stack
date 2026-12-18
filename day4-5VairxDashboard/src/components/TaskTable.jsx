import StatusBadge from "./StatusBadge";

function TaskTable({ tasks, onEdit, onDelete }) {
    return (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left">

                    <thead className="bg-slate-50 text-slate-500 text-sm">
                        <tr>
                            <th className="p-4">Task</th>
                            <th className="p-4">Owner</th>
                            <th className="p-4">Due date</th>
                            <th className="p-4">Priority</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {tasks.map((task) => (
                            <tr key={task.id} className="border-t border-slate-100">
                                <td className="p-4 font-medium text-slate-800">{task.title}</td>
                                <td className="p-4 text-slate-600">{task.owner}</td>
                                <td className="p-4 text-slate-600 whitespace-nowrap">{task.due_date}</td>
                                <td className="p-4 text-slate-600">{task.priority}</td>
                                <td className="p-4"><StatusBadge status={task.status} /></td>
                                <td className="p-4">
                                    <button
                                        onClick={() => onEdit(task)}
                                        className="text-indigo-600 mr-3"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => onDelete(task.id)}
                                        className="text-red-600"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default TaskTable;