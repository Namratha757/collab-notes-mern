import { Link, useLocation } from "react-router-dom";
import { Plus, FileText, Share2, LogOut } from "lucide-react";

export default function Sidebar() {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? "text-pink-400 font-semibold"
      : "text-gray-300 hover:text-pink-300";

  return (
    <aside className="w-72 h-screen bg-black/90 backdrop-blur-xl border-r border-white/10 p-6 flex flex-col justify-between shadow-xl">

      {/* Logo Section */}
      <div>
        <h1 className="text-3xl font-bold mb-8 text-white">
          Collab <span className="text-pink-400">Notes</span>
        </h1>

        {/* Navigation */}
        <nav className="flex flex-col gap-4 text-lg">
          <Link to="/notes" className={`flex items-center gap-3 transition ${isActive("/notes")}`}>
            <FileText size={20} /> All Notes
          </Link>

          <Link to="/notes/shared" className={`flex items-center gap-3 transition ${isActive("/notes/shared")}`}>
            <Share2 size={20} /> Shared With Me
          </Link>
        </nav>

        {/* Create Note */}
        <div className="mt-10">
          <p className="text-gray-400 mb-2 text-sm">Create new note</p>

          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Enter title..."
              className="flex-1 p-2 rounded-xl bg-white/5 
                         border border-white/10 text-white 
                         placeholder-gray-400
                         focus:border-pink-400 focus:outline-none"
            />

            <button className="p-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 transition shadow-md">
              <Plus size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col gap-4">
        <h3 className="text-lg font-semibold text-gray-200">Your Notes</h3>
        <h3 className="text-lg font-semibold text-gray-200">Shared With You</h3>

        <button className="mt-4 py-2 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-700 to-pink-600 hover:opacity-90 font-semibold transition shadow-md">
          <LogOut size={20} /> Logout
        </button>
      </div>
    </aside>
  );
}
