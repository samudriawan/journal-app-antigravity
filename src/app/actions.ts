'use server'

import { createClient } from '@supabase/supabase-js'
import { revalidatePath } from 'next/cache'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY as string

const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: {
        fetch: (...args) => fetch(args[0], { ...args[1], cache: 'no-store' })
    }
})

export async function getTrades() {
    const { data, error } = await supabase
        .from('trades')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching trades:', error)
        return []
    }
    return data
}

export async function addTrade(formData: FormData) {
    const pair = formData.get('pair') as string
    const type = formData.get('type') as string

    const entryPriceStr = formData.get('entry_price') as string
    const entry_price = entryPriceStr ? parseFloat(entryPriceStr) : null

    const qtyStr = formData.get('qty') as string
    const qty = qtyStr ? parseFloat(qtyStr) : null

    const leverageStr = formData.get('leverage') as string
    const leverage = leverageStr ? parseFloat(leverageStr) : null

    let size = parseFloat(formData.get('size') as string)
    if (isNaN(size) && entry_price !== null && qty !== null) {
        let val = entry_price * qty
        if (leverage && leverage > 0) {
            val = val / leverage
        }
        size = Math.round(val)
    }

    const pnlStr = formData.get('pnl') as string
    const pnl = pnlStr ? parseFloat(pnlStr) : null
    const notes = formData.get('notes') as string

    const { error } = await supabase
        .from('trades')
        .insert([
            { pair, type, entry_price, qty, leverage, size, pnl, notes }
        ])

    if (error) {
        console.error('Error adding trade:', error)
        throw new Error('Could not add trade')
    }

    revalidatePath('/')
}

export async function deleteTrade(id: string) {
    const { error } = await supabase
        .from('trades')
        .delete()
        .eq('id', id)

    if (error) {
        console.error('Error deleting trade:', error)
        throw new Error('Could not delete trade')
    }

    revalidatePath('/')
}

export async function updateTrade(id: string, formData: FormData) {
    const pair = formData.get('pair') as string
    const type = formData.get('type') as string

    const entryPriceStr = formData.get('entry_price') as string
    const entry_price = entryPriceStr ? parseFloat(entryPriceStr) : null

    const qtyStr = formData.get('qty') as string
    const qty = qtyStr ? parseFloat(qtyStr) : null

    const leverageStr = formData.get('leverage') as string
    const leverage = leverageStr ? parseFloat(leverageStr) : null

    let size = parseFloat(formData.get('size') as string)
    if (isNaN(size) && entry_price !== null && qty !== null) {
        let val = entry_price * qty
        if (leverage && leverage > 0) {
            val = val / leverage
        }
        size = Math.round(val)
    }

    const pnlStr = formData.get('pnl') as string
    const pnl = pnlStr ? parseFloat(pnlStr) : null
    const notes = formData.get('notes') as string

    const { error } = await supabase
        .from('trades')
        .update({ pair, type, entry_price, qty, leverage, size, pnl, notes })
        .eq('id', id)

    if (error) {
        console.error('Error updating trade:', error)
        throw new Error('Could not update trade')
    }

    revalidatePath('/')
}
