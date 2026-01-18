export default function Diagnostics({ url, setUrl, analyzeSite, loading }) {
  return (
    <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-8 animate-fadeUp">
      <input
        className="p-3 w-full md:w-96 rounded-lg border-2 border-gray-700 focus:border-cyan-400 bg-gray-800 text-white transition"
        placeholder="Enter website URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <button
        className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition-all"
        onClick={analyzeSite}
        disabled={loading}
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>
    </div>
  );
}
