// src/components/Navbar.jsx
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `text-sm font-medium ${
      isActive ? "text-cyan-400" : "text-slate-300"
    } hover:text-cyan-400 transition`;

  return (
    <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex justify-between items-center">
      <h1 className="text-cyan-400 text-xl font-bold tracking-wide">
        SitePulse
      </h1>

      <div className="flex gap-6">
        <NavLink to="/" className={linkClass}>
          Dashboard
        </NavLink>
        <NavLink to="/diagnostics" className={linkClass}>
          Diagnostics
        </NavLink>
        <NavLink to="/reports" className={linkClass}>
          Reports
        </NavLink>
        <NavLink to="/settings" className={linkClass}>
          Settings
        </NavLink>
      </div>
    </nav>
  );
}
