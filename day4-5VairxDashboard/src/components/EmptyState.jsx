function EmptyState() {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">

      <div className="text-4xl mb-3">
        🔍
      </div>

      <h3 className="text-lg font-semibold text-slate-800">
        No tasks found
      </h3>

      <p className="text-sm text-slate-500 mt-2">
        Try changing your search or filter to find tasks.
      </p>

    </div>
  );
}

export default EmptyState;
