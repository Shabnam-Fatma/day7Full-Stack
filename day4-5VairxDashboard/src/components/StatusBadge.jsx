function StatusBadge({status}) {
    const statusStyles = {
        Completed: "bg-green-100 text-green-700",
        "In progress": "bg-blue-100 text-blue-700",
        Blocked: "bg-red-100 text-red-700",
    }
    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusStyles[status] || "bg-slate-100 text-slate-700"}`}>{status}</span>
    )
}

export default StatusBadge;