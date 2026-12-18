function Topbar( {onMenuClick}  ) {
    return (
        <header className="w-full bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">

            <div>
                <h2 className="text-lg font-semibold text-slate-800">Dashboard</h2>
                <button
                    onClick={onMenuClick}
                    className="md:hidden p-2 rounded-lg hover:bg-slate-100"
                    aria-label="Open navigation menu"
                    >
                    ☰
                </button>
                <p className="text-sm text-slate-500">Welcome back!</p>
            </div>

            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold">S</div>
                
                <div>
                    <p className="text-sm font-semibold text-slate-800">Shabnam</p>
                    <p className="text-xs text-slate-500">
                        Team member
                    </p>
                </div>
            </div>

        </header>
    )
}
export default Topbar