
import { AppData, Trade } from '../types';

const STORAGE_KEY = 'cryptoTradeJournalData';

const defaultData: AppData = {
  trades: [],
  journalNotes: "My first journal entry...",
};

// Função para migrar trades antigos para o novo formato
const migrateTrade = (trade: any): Trade => {
  // Se o trade já tem todos os campos novos, retorna como está
  if (trade.capital !== undefined && trade.leverage !== undefined && trade.stopLoss !== undefined) {
    return trade as Trade;
  }
  
  // Migração: adiciona valores padrão para campos ausentes
  const migratedTrade: Trade = {
    id: trade.id,
    pair: trade.pair || 'BTC/USDT',
    type: trade.type === 'Comprar' ? 'Long' : trade.type === 'Vender' ? 'Short' : 'Long',
    entryPrice: trade.entryPrice || 0,
    exitPrice: trade.exitPrice || 0,
    capital: trade.capital || 100, // Valor padrão
    leverage: trade.leverage || 10, // Alavancagem padrão
    stopLoss: trade.stopLoss || (trade.type === 'Long' || trade.type === 'Comprar' 
      ? trade.entryPrice * 0.95 
      : trade.entryPrice * 1.05), // Stop padrão a 5%
    result: trade.result || 0,
    resultPercentage: trade.resultPercentage || 0,
    strategy: trade.strategy || 'N/D',
    date: trade.date || new Date().toISOString(),
    notes: trade.notes || '',
  };
  
  return migratedTrade;
};

export const loadData = (): AppData => {
  try {
    const serializedData = localStorage.getItem(STORAGE_KEY);
    if (serializedData === null) {
      return defaultData;
    }
    const data: AppData = JSON.parse(serializedData);
    // Basic validation
    if (Array.isArray(data.trades) && typeof data.journalNotes === 'string') {
      // Migrar trades antigos para o novo formato
      const migratedTrades = data.trades.map(migrateTrade);
      return {
        ...data,
        trades: migratedTrades,
      };
    }
    return defaultData;
  } catch (error) {
    console.error("Could not load data from localStorage", error);
    return defaultData;
  }
};

export const saveData = (data: AppData) => {
  try {
    const serializedData = JSON.stringify(data);
    localStorage.setItem(STORAGE_KEY, serializedData);
  } catch (error) {
    console.error("Could not save data to localStorage", error);
  }
};

export const exportData = (data: AppData, format: 'json' | 'csv') => {
  if (format === 'json') {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(data, null, 2)
    )}`;
    const link = document.createElement("a");
    link.href = jsonString;
    link.download = "crypto_trade_journal.json";
    link.click();
  } else if (format === 'csv') {
    const header = Object.keys(data.trades[0] || {}).join(',');
    const rows = data.trades.map(trade => 
      Object.values(trade).map(value => `"${String(value).replace(/"/g, '""')}"`).join(',')
    );
    const csvContent = [header, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "crypto_trade_journal.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};
