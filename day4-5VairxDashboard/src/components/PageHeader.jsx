function PageHeader({ onCreateTask }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Team overview
        </h1>

        <p className="text-sm text-slate-500 mt-1">
          Track tasks, monitor progress, and manage your team's work.
        </p>
      </div>

      <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium" onClick={onCreateTask}>
        + Create task
      </button>

    </div>
  );
}

export default PageHeader;