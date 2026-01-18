export default function Dashboard() {
  return (
    <div className="grid grid-cols-12 gap-6 p-6">
      <Sidebar />
      
      <main className="col-span-10 space-y-6">
        <StatusOverview />
        <MetricsGrid />
        <InsightsSection />
        <StatusGraph />
      </main>
    </div>
  );
}
