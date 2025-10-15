
import { AppData, Trade } from '../types';

const STORAGE_KEY = 'cryptoTradeJournalData';

const defaultData: AppData = {
  trades: [],
  journalNotes: "My first journal entry...",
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
      return data;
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
