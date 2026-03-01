export type Trade = {
    id: string;
    created_at: string;
    pair: string;
    type: 'LONG' | 'SHORT';
    entry_price: number | null;
    qty: number | null;
    leverage: number | null;
    size: number;
    pnl: number | null;
    notes: string | null;
};
