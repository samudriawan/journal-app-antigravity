'use client'

import { Trade } from "@/types";
import { Trash2, Edit2, AlertCircle } from "lucide-react";
import { deleteTrade } from "@/app/actions";
import { useState, useTransition } from "react";
import { TradeForm } from "./TradeForm";

export function TradeList({ trades }: { trades: Trade[] }) {
    const [isPending, startTransition] = useTransition();
    const [tradeToEdit, setTradeToEdit] = useState<Trade | null>(null);
    const [tradeToDelete, setTradeToDelete] = useState<Trade | null>(null);

    const confirmDelete = () => {
        if (!tradeToDelete) return;

        startTransition(async () => {
            await deleteTrade(tradeToDelete.id);
            setTradeToDelete(null);
        });
    };

    return (
        <div className="glass rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-white/5 bg-white/5 text-zinc-400 text-sm">
                            <th className="p-4 font-medium whitespace-nowrap">Date</th>
                            <th className="p-4 font-medium whitespace-nowrap">Pair</th>
                            <th className="p-4 font-medium text-center whitespace-nowrap">Type</th>
                            <th className="p-4 font-medium text-right whitespace-nowrap">Entry Price</th>
                            <th className="p-4 font-medium text-right whitespace-nowrap">Qty</th>
                            <th className="p-4 font-medium text-right whitespace-nowrap">Leverage</th>
                            <th className="p-4 font-medium text-right whitespace-nowrap">Value (Size)</th>
                            <th className="p-4 font-medium text-right whitespace-nowrap">PnL</th>
                            <th className="p-4 font-medium text-center whitespace-nowrap">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {trades.length === 0 ? (
                            <tr>
                                <td colSpan={8} className="p-8 text-center text-zinc-500">
                                    No trades logged yet.
                                </td>
                            </tr>
                        ) : (
                            trades.map((trade) => (
                                <tr key={trade.id} className="hover:bg-white/5 transition-colors">
                                    <td className="p-4 text-zinc-300 whitespace-nowrap">
                                        {new Date(trade.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="p-4 font-bold text-white whitespace-nowrap">{trade.pair}</td>
                                    <td className="p-4 text-sm font-medium text-center">
                                        <span className={`px-2 py-1 rounded-md ${trade.type === 'LONG' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                                            {trade.type}
                                        </span>
                                    </td>
                                    <td className="p-4 text-zinc-300 text-right whitespace-nowrap">
                                        {trade.entry_price ? `$${trade.entry_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}` : '-'}
                                    </td>
                                    <td className="p-4 text-zinc-300 text-right whitespace-nowrap">
                                        {trade.qty?.toLocaleString() ?? '-'}
                                    </td>
                                    <td className="p-4 text-zinc-300 text-right whitespace-nowrap">
                                        {trade.leverage ? `${trade.leverage}x` : '-'}
                                    </td>
                                    <td className="p-4 text-white font-medium text-right whitespace-nowrap">
                                        ${trade.size.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </td>
                                    <td className="p-4 text-right whitespace-nowrap">
                                        {trade.pnl !== null ? (
                                            <span className={`font-bold ${trade.pnl >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                                                {trade.pnl >= 0 ? '+' : ''}${trade.pnl.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </span>
                                        ) : (
                                            <span className="text-zinc-500">-</span>
                                        )}
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center justify-center gap-3">
                                            <button
                                                onClick={() => setTradeToEdit(trade)}
                                                className="text-zinc-500 hover:text-emerald-500 transition-colors disabled:opacity-50"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => setTradeToDelete(trade)}
                                                className="text-zinc-500 hover:text-rose-500 transition-colors disabled:opacity-50"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Hidden edit form mechanism triggered by state */}
            {tradeToEdit && (
                <TradeForm tradeToEdit={tradeToEdit} onCancelEdit={() => setTradeToEdit(null)} />
            )}

            {/* Delete Confirmation Modal */}
            {tradeToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="glass w-full max-w-sm rounded-2xl p-6 relative animate-in fade-in zoom-in duration-200 shadow-2xl">
                        <div className="flex flex-col items-center text-center">
                            <div className="w-12 h-12 rounded-full bg-rose-500/10 flex items-center justify-center mb-4">
                                <AlertCircle className="w-6 h-6 text-rose-500" />
                            </div>
                            <h2 className="text-lg font-bold mb-2 text-white">Delete Trade?</h2>
                            <p className="text-zinc-400 text-sm mb-6">
                                Are you sure you want to delete this {tradeToDelete.pair} trade? This action cannot be undone.
                            </p>

                            <div className="flex gap-3 w-full">
                                <button
                                    onClick={() => setTradeToDelete(null)}
                                    className="flex-1 py-2 px-4 rounded-xl font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmDelete}
                                    disabled={isPending}
                                    className="flex-1 bg-rose-500 hover:bg-rose-600 text-white py-2 px-4 rounded-xl font-medium transition-colors disabled:opacity-50 shadow-lg shadow-rose-500/20"
                                >
                                    {isPending ? 'Deleting...' : 'Delete'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
