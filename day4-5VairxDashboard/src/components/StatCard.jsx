function StatCard({title, count, description}) {
    return (
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">{count}</p>
            <p className="text-xs text-slate-400 mt-2">{description}</p>
        </div>
    )
}

export default StatCard