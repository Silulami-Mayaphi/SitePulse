import { Doughnut } from "react-chartjs-2";

export default function Reports({ data, chartData }) {
  if (!data) return <p className="text-center text-gray-400">Run a diagnostic first.</p>;

  return (
    <div className="max-w-md mx-auto bg-gray-800 p-6 rounded-xl shadow-2xl animate-fadeUp">
      <h2 className="text-xl font-bold text-center mb-4 text-cyan-400">
        Overall Score
      </h2>
      <Doughnut data={chartData} />
    </div>
  );
}
