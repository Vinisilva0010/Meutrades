
export type TradeType = 'Long' | 'Short';

export interface Trade {
  id: string;
  pair: string;
  type: TradeType;
  entryPrice: number;
  exitPrice: number;
  capital: number; // Valor investido em USD
  leverage: number; // Alavancagem (ex: 10x = 10)
  stopLoss: number; // Preço do stop loss
  result: number; // Lucro/Prejuízo em USD
  resultPercentage: number; // Retorno em %
  strategy: string;
  date: string;
  notes: string;
}

export interface AppData {
  trades: Trade[];
  journalNotes: string;
}
