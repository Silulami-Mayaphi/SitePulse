import { useState } from "react";
import axios from "axios";
import {
  FiZap,
  FiSearch,
  FiLock,
  FiSmartphone,
} from "react-icons/fi";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import ClipLoader from "react-spinners/ClipLoader";
import Payment from "./pages/Payment";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";

ChartJS.register(ArcElement, Tooltip, Legend);

function AnalyzerApp() {
  const navigate = useNavigate();

  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [expandedCard, setExpandedCard] = useState(null);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState("");
  const [thankYou, setThankYou] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("");

  const packages = [
    {
      title: "Performance Boost",
      price: 1499,
      label: "R1,499",
      description: "Fix slow load times, optimize scripts & images.",
    },
    {
      title: "SEO Starter",
      price: 2199,
      label: "R2,199",
      description: "Improve SEO structure, meta tags, and indexing.",
    },
    {
      title: "Security Package",
      price: 1899,
      label: "R1,899",
      description: "Protect your website against hacks and vulnerabilities.",
    },
    {
      title: "Mobile Friendly",
      price: 1099,
      label: "R1,099",
      description: "Ensure full mobile responsiveness and usability.",
    },
  ];

  const analyzeSite = async () => {
    if (!url.trim()) return;

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await axios.post("http://localhost:5000/analyze", { url });
      setData(res.data);
    } catch (err) {
      setError("Could not fetch website. Make sure the URL is correct.");
    }

    setLoading(false);
  };

  const handleHireClick = (pkgTitle) => {
    setSelectedPackage(pkgTitle);
    setShowModal(true);
  };

  const handleEmailSubmit = async () => {
    if (!email.trim()) return;

    try {
      await axios.post("http://localhost:5000/lead", {
        email,
        website: url,
        selectedPackage,
      });

      setShowModal(false);
      setThankYou(true);
      setEmail("");
    } catch (err) {
      alert("Something went wrong, try again.");
    }
  };

  const goToPayment = () => {
    const pkg = packages.find(p => p.title === selectedPackage);

    if (!pkg) {
      alert("Package not found.");
      return;
    }

    const encodedSite = encodeURIComponent(url);
    const encodedPkg = encodeURIComponent(pkg.title);

    navigate(
      `/pay?site=${encodedSite}&pkg=${encodedPkg}&price=${pkg.price}`
    );
  };

  const cards = [
    { key: "performance", label: "Performance", icon: <FiZap /> },
    { key: "seo", label: "SEO", icon: <FiSearch /> },
    { key: "security", label: "Security", icon: <FiLock /> },
    { key: "mobile", label: "Mobile", icon: <FiSmartphone /> },
  ];

  const getColor = (score) => {
    if (score >= 85) return "from-green-400 to-green-600";
    if (score >= 65) return "from-yellow-400 to-yellow-600";
    return "from-red-400 to-red-600";
  };

  const chartData =
    data && {
      labels: ["Performance", "SEO", "Security", "Mobile"],
      datasets: [
        {
          data: [
            data.performance.score,
            data.seo.score,
            data.security.score,
            data.mobile.score,
          ],
          backgroundColor: ["#22C55E", "#FACC15", "#EF4444", "#3B82F6"],
        },
      ],
    };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 px-4 md:px-12 py-8">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold text-cyan-400 mb-4">
          SitePulse
        </h1>
        <p className="text-gray-300 mb-6 text-lg">
          Diagnose your website and get actionable insights in seconds.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-4">
          <input
            className="p-3 w-full md:w-96 rounded-lg border-2 border-gray-700 focus:border-cyan-400 bg-gray-800 text-white transition"
            placeholder="Enter website URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button
            className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-6 py-3 rounded-lg"
            onClick={analyzeSite}
            disabled={loading}
          >
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </div>

        {error && <p className="text-red-500 mt-4">{error}</p>}
      </header>

      {loading && (
        <div className="flex justify-center my-8">
          <ClipLoader color="#0EA5E9" size={50} />
        </div>
      )}

      {data && (
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {cards.map((card) => (
              <div
                key={card.key}
                className={`p-5 rounded-xl cursor-pointer bg-gradient-to-r ${getColor(
                  data[card.key].score
                )}`}
                onClick={() =>
                  setExpandedCard(
                    expandedCard === card.key ? null : card.key
                  )
                }
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-lg">{card.label}</h2>
                  <div className="text-2xl">{card.icon}</div>
                </div>

                <p className="text-4xl font-extrabold mt-2">
                  {data[card.key].score}%
                </p>
                <p className="mt-1">{data[card.key].status}</p>

                {expandedCard === card.key && (
                  <div className="mt-3 bg-gray-800 p-3 rounded-lg">
                    {data[card.key].recommendation}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="max-w-md mx-auto bg-gray-800 p-6 rounded-xl mb-12">
            <h2 className="text-xl font-bold text-center mb-4 text-cyan-400">
              Overall Score
            </h2>
            <Doughnut data={chartData} />
          </div>

          <div className="mb-12">
            <h2 className="text-3xl font-bold text-cyan-400 mb-6 text-center">
              Service Packages
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {packages.map((pkg) => (
                <div
                  key={pkg.title}
                  className="bg-gray-800 rounded-xl p-5"
                >
                  <h3 className="text-xl font-bold mb-2">
                    {pkg.title}
                  </h3>
                  <p className="text-gray-300 mb-4">
                    {pkg.description}
                  </p>
                  <p className="text-cyan-400 font-bold mb-4">
                    {pkg.label}
                  </p>
                  <button
                    className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-2 rounded-lg"
                    onClick={() => handleHireClick(pkg.title)}
                  >
                    Hire me to fix
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center">
          <div className="bg-gray-900 rounded-xl p-6 w-80">
            <h3 className="text-xl font-bold text-cyan-400 mb-4">
              Enter your email
            </h3>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full p-3 rounded-lg mb-4 text-black"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              className="w-full bg-cyan-500 py-2 rounded-lg"
              onClick={handleEmailSubmit}
            >
              Submit
            </button>
            <button
              className="w-full mt-2 bg-gray-700 py-2 rounded-lg"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {thankYou && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center">
          <div className="bg-gray-900 rounded-xl p-6 w-96 text-center">
            <h3 className="text-xl font-bold text-cyan-400 mb-4">
              Thank You!
            </h3>
            <p className="text-gray-300 mb-4">
              Check your email to complete your order.
            </p>

            <button
              className="w-full bg-cyan-500 py-2 rounded-lg mb-2"
              onClick={goToPayment}
            >
              Proceed to Payment Now
            </button>

            <button
              className="w-full bg-gray-700 py-2 rounded-lg"
              onClick={() => setThankYou(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AnalyzerApp />} />
        <Route path="/pay" element={<Payment />} />
      </Routes>
    </Router>
  );
}
