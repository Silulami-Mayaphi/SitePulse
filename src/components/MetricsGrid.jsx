const metrics = [
  { label: "Uptime", value: "99.8%", color: "text-green-400" },
  { label: "Response Time", value: "240ms", color: "text-cyan-400" },
  { label: "Active Users", value: "1,240", color: "text-indigo-400" },
  { label: "Errors Today", value: "2", color: "text-amber-400" },
];

export default function MetricsGrid() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {metrics.map((m) => (
        <div key={m.label} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <p className="text-slate-400 text-sm">{m.label}</p>
          <p className={`text-xl font-bold ${m.color}`}>{m.value}</p>
        </div>
      ))}
    </div>
  );
}
