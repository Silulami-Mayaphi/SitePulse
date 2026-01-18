export default function Dashboard({ data, cards, getColor, setExpandedCard, expandedCard }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 animate-fadeUp">
      {data &&
        cards.map((card) => (
          <div
            key={card.key}
            className={`p-5 rounded-xl shadow-xl cursor-pointer transform hover:scale-105 transition-all duration-300 bg-gradient-to-r ${getColor(
              data[card.key].score
            )}`}
            onClick={() =>
              setExpandedCard(expandedCard === card.key ? null : card.key)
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
              <div className="mt-3 bg-gray-800 p-3 rounded-lg text-gray-200 transition-all">
                {data[card.key].recommendation}
              </div>
            )}
          </div>
        ))}
    </div>
  );
}
