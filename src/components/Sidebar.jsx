export default function Sidebar() {
  return (
    <aside className="col-span-2 bg-slate-900 rounded-xl p-4 space-y-4 border border-slate-800">
      <p className="text-slate-400 text-sm">System</p>
      <p className="text-slate-200 cursor-pointer">Live Monitor</p>
      <p className="text-slate-200 cursor-pointer">Scans</p>
      <p className="text-slate-200 cursor-pointer">Reports</p>
      <p className="text-slate-200 cursor-pointer">Logs</p>
    </aside>
  );
}
