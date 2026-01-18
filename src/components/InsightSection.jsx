import { useState } from "react";

export default function InsightsSection() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg">AI Insights</h2>
        <button 
          onClick={() => setOpen(!open)}
          className="text-cyan-400"
        >
          {open ? "Hide" : "Expand"}
        </button>
      </div>

      {open && (
        <p className="mt-4 text-slate-300">
          Your system shows stable performance with minor latency spikes 
          during peak hours. Recommend caching optimization.
        </p>
      )}
    </div>
  );
}
