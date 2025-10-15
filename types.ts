
export type TradeType = 'Comprar' | 'Vender';

export interface Trade {
  id: string;
  pair: string;
  type: TradeType;
  entryPrice: number;
  exitPrice: number;
  result: number;
  strategy: string;
  date: string;
  notes: string;
}

export interface AppData {
  trades: Trade[];
  journalNotes: string;
}
