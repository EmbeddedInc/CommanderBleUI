import MetricCards from "@/components/debug/metric-cards";
import LiveChart from "@/components/debug/live-chart";

export default function Debug() {
  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-4" data-testid="title-debug">Debug & Statistics</h2>
      
      <MetricCards />
      
      <div className="mt-6">
        <LiveChart />
      </div>
    </div>
  );
}
