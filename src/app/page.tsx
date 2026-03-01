import { DashboardMetrics } from "@/components/DashboardMetrics";
import { TradeForm } from "@/components/TradeForm";
import { TradeList } from "@/components/TradeList";
import { getTrades } from "./actions";

export const dynamic = 'force-dynamic';

export default async function Home() {
  const trades = await getTrades();

  return (
    <main className="max-w-6xl mx-auto p-6 min-h-screen">
      <header className="flex items-center justify-between mb-12 mt-8">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">Alpha Journal</h1>
          <p className="text-zinc-400">Track your crypto trades with precision.</p>
        </div>
        <TradeForm />
      </header>

      <DashboardMetrics trades={trades} />

      <div className="mt-12">
        <h2 className="text-2xl font-bold text-white mb-6">Trade History</h2>
        <TradeList trades={trades} />
      </div>
    </main>
  );
}
