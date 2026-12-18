function AppSidebar({ isOpen, onClose }) {
    return (
        <aside className={`
                fixed inset-y-0 left-0 z-50 w-64
                min-h-screen bg-slate-900 text-white p-6
                transform transition-transform duration-200
                md:static md:translate-x-0
                ${isOpen ? "translate-x-0" : "-translate-x-full"}
            `}
        >
            <h2 className="text-2xl font-bold mb-10">VAiRx</h2>
            <button
                onClick={onClose}
                className="md:hidden mb-4"
                aria-label="Close navigation menu"
            >
            ✕ Close
            </button>
            <nav>
                <ul className="space-y-4">
                    <li className="bg-slate-700 p-3 rounded-lg">Dashboard</li>
                    <li className="p-3">Tasks</li>
                    <li className="p-3">Team</li>
                    <li className="p-3">Settings</li>
                </ul>
            </nav>
        </aside>
    )
}

export default AppSidebar