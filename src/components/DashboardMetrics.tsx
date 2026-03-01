import { Trade } from "@/types";
import { ArrowUpRight, ArrowDownRight, Activity, Wallet } from "lucide-react";

export function DashboardMetrics({ trades }: { trades: Trade[] }) {
    const totalPnl = trades.reduce((acc, t) => acc + (t.pnl || 0), 0);
    const winCount = trades.filter((t) => (t.pnl || 0) > 0).length;
    const winRate = trades.length > 0 ? (winCount / trades.length) * 100 : 0;
    const bestTrade = trades.length > 0 ? Math.max(...trades.map((t) => t.pnl || 0)) : 0;

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <MetricCard
                title="Total PNL"
                value={`$${totalPnl.toFixed(2)}`}
                icon={<Wallet className="w-5 h-5 text-zinc-400" />}
                trend={totalPnl >= 0 ? 'up' : 'down'}
            />
            <MetricCard
                title="Win Rate"
                value={`${winRate.toFixed(1)}%`}
                icon={<Activity className="w-5 h-5 text-zinc-400" />}
            />
            <MetricCard
                title="Total Trades"
                value={trades.length.toString()}
                icon={<Activity className="w-5 h-5 text-zinc-400" />}
            />
            <MetricCard
                title="Best Trade"
                value={`$${bestTrade.toFixed(2)}`}
                icon={bestTrade >= 0 ? <ArrowUpRight className="w-5 h-5 text-emerald-500" /> : <ArrowDownRight className="w-5 h-5 text-rose-500" />}
                trend={bestTrade >= 0 ? 'up' : 'down'}
            />
        </div>
    );
}

function MetricCard({ title, value, icon, trend }: { title: string, value: string, icon: React.ReactNode, trend?: 'up' | 'down' }) {
    const isUp = trend === 'up';
    const isDown = trend === 'down';

    return (
        <div className="glass p-6 rounded-2xl flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
                <span className="text-zinc-400 text-sm font-medium">{title}</span>
                {icon}
            </div>
            <div className={`text-3xl font-bold ${isUp ? 'text-emerald-500' : isDown ? 'text-rose-500' : 'text-white'}`}>
                {value}
            </div>
        </div>
    );
}
