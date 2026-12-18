function SearchInput({search, setSearch}) {
    return (
        <div className="w-full sm:max-w-sm">
            <label htmlFor="task-search" className="sr-only">Search tasks</label>
            <input 
                id="task-search"
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
        </div>
    )
}

export default SearchInput