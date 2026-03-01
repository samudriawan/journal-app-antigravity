'use client'

import { addTrade, updateTrade } from "@/app/actions";
import { useState, useTransition, useEffect } from "react";
import { Plus, Edit2 } from "lucide-react";
import { Trade } from "@/types";

export function TradeForm({ tradeToEdit, onCancelEdit }: { tradeToEdit?: Trade | null, onCancelEdit?: () => void }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isPending, startTransition] = useTransition();

    const [entryPrice, setEntryPrice] = useState(tradeToEdit?.entry_price?.toString() || '');
    const [qty, setQty] = useState(tradeToEdit?.qty?.toString() || '');
    const [leverage, setLeverage] = useState(tradeToEdit?.leverage?.toString() || '');
    const [size, setSize] = useState(tradeToEdit?.size?.toString() || '');

    // Sync state if editing a trade
    useEffect(() => {
        if (tradeToEdit) {
            setIsOpen(true);
            setEntryPrice(tradeToEdit.entry_price?.toString() || '');
            setQty(tradeToEdit.qty?.toString() || '');
            setLeverage(tradeToEdit.leverage?.toString() || '');
            setSize(tradeToEdit.size?.toString() || '');
        }
    }, [tradeToEdit]);

    // Auto-calculate size/value when entry price, qty, or leverage changes
    useEffect(() => {
        const ep = parseFloat(entryPrice);
        const q = parseFloat(qty);
        const lev = parseFloat(leverage);

        if (!isNaN(ep) && !isNaN(q)) {
            let val = ep * q;
            if (!isNaN(lev) && lev > 0) {
                val = val / lev;
            }
            // Calculate size (value) rounded
            setSize(Math.round(val).toString());
        }
    }, [entryPrice, qty, leverage]);

    const handleClose = () => {
        setIsOpen(false);
        if (onCancelEdit) onCancelEdit();
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        startTransition(async () => {
            if (tradeToEdit) {
                await updateTrade(tradeToEdit.id, formData);
            } else {
                await addTrade(formData);
            }
            handleClose();
        });
    };

    return (
        <>
            {!tradeToEdit && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="glass hover:bg-white/10 text-white font-medium py-2 px-4 rounded-xl flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
                >
                    <Plus className="w-5 h-5" />
                    Log Trade
                </button>
            )}

            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="glass w-full max-w-lg rounded-2xl p-6 relative animate-in fade-in zoom-in duration-200 shadow-2xl overflow-y-auto max-h-[90vh]">
                        <h2 className="text-xl font-bold mb-6 text-white">{tradeToEdit ? 'Edit Trade' : 'Log New Trade'}</h2>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Pair (e.g., BTC/USDT)</label>
                                    <input defaultValue={tradeToEdit?.pair} required name="pair" type="text" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors" placeholder="BTC/USDT" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Type</label>
                                    <select defaultValue={tradeToEdit?.type || 'LONG'} name="type" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors">
                                        <option value="LONG">Long</option>
                                        <option value="SHORT">Short</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Avg. Entry Price</label>
                                    <input value={entryPrice} onChange={e => setEntryPrice(e.target.value)} name="entry_price" type="number" step="any" min="0" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors" placeholder="Optional" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Quantity</label>
                                    <input value={qty} onChange={e => setQty(e.target.value)} name="qty" type="number" step="any" min="0" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors" placeholder="Optional" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Leverage (x)</label>
                                    <input value={leverage} onChange={e => setLeverage(e.target.value)} name="leverage" type="number" step="any" min="0" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors" placeholder="e.g. 10" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Value / Size ($)</label>
                                    <input value={size} onChange={e => setSize(e.target.value)} required name="size" type="number" step="any" min="0" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors" placeholder="Auto-calculated or enter directly" />
                                </div>
                            </div>

                            <div className="animate-in slide-in-from-top-2 fade-in duration-200">
                                <label className="block text-sm font-medium text-zinc-400 mb-1">PnL ($)</label>
                                <input defaultValue={tradeToEdit?.pnl || ''} required name="pnl" type="number" step="any" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors" placeholder="150.00" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-zinc-400 mb-1">Notes</label>
                                <textarea defaultValue={tradeToEdit?.notes || ''} name="notes" rows={3} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors resize-none" placeholder="Reason for entering..."></textarea>
                            </div>

                            <div className="flex gap-3 mt-8 pt-4 border-t border-white/10">
                                <button type="button" onClick={handleClose} className="flex-1 py-2 px-4 rounded-xl font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
                                    Cancel
                                </button>
                                <button type="submit" disabled={isPending} className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-2 px-4 rounded-xl font-medium transition-colors disabled:opacity-50 shadow-lg shadow-emerald-500/20">
                                    {isPending ? 'Saving...' : (tradeToEdit ? 'Update Trade' : 'Save Trade')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
