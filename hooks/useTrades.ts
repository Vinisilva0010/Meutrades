

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Trade, AppData } from '../types';
import { loadData, saveData } from '../utils/storage';

export const useTrades = () => {
  const [data, setData] = useState<AppData>(loadData());

  useEffect(() => {
    saveData(data);
  }, [data]);

  const addTrade = useCallback((newTrade: Omit<Trade, 'id' | 'result'>) => {
    const result = newTrade.type === 'Comprar'
      ? newTrade.exitPrice - newTrade.entryPrice
      : newTrade.entryPrice - newTrade.exitPrice;

    const tradeWithId: Trade = {
      ...newTrade,
      id: new Date().toISOString() + Math.random(),
      result: parseFloat(result.toFixed(4)), // Ensure result is a number
    };

    setData(prevData => ({
      ...prevData,
      trades: [tradeWithId, ...prevData.trades],
    }));
  }, []);

  const updateTrade = useCallback((updatedTrade: Trade) => {
    const result = updatedTrade.type === 'Comprar'
      ? updatedTrade.exitPrice - updatedTrade.entryPrice
      : updatedTrade.entryPrice - updatedTrade.exitPrice;

    const newTradeWithResult = { ...updatedTrade, result: parseFloat(result.toFixed(4)) };

    setData(prevData => ({
      ...prevData,
      trades: prevData.trades.map(trade => 
        trade.id === newTradeWithResult.id ? newTradeWithResult : trade
      ),
    }));
  }, []);

  const deleteTrade = useCallback((tradeId: string) => {
    setData(prevData => ({
      ...prevData,
      trades: prevData.trades.filter(trade => trade.id !== tradeId),
    }));
  }, []);

  const updateJournalNotes = useCallback((notes: string) => {
    setData(prevData => ({ ...prevData, journalNotes: notes }));
  }, []);

  const resetData = useCallback(() => {
    if(window.confirm("Tem certeza de que deseja redefinir todos os dados? Esta ação não pode ser desfeita.")){
        setData({ trades: [], journalNotes: "" });
    }
  }, []);

  const stats = useMemo(() => {
    const totalTrades = data.trades.length;
    const wins = data.trades.filter(t => t.result > 0);
    const losses = data.trades.filter(t => t.result <= 0);

    const totalProfit = wins.reduce((acc, t) => acc + t.result, 0);
    const totalLoss = losses.reduce((acc, t) => acc + t.result, 0);
    const winrate = totalTrades > 0 ? (wins.length / totalTrades) * 100 : 0;
    
    // Fix: Explicitly type the initial value for `reduce`.
    // This ensures TypeScript correctly infers the type of the accumulator `acc`
    // and the resulting `strategies` object, preventing properties from being typed as `unknown`.
    const strategies = data.trades.reduce((acc, trade) => {
      if (!acc[trade.strategy]) {
        acc[trade.strategy] = { totalProfit: 0, count: 0 };
      }
      acc[trade.strategy].totalProfit += trade.result;
      acc[trade.strategy].count += 1;
      return acc;
    }, {} as Record<string, { totalProfit: number; count: number }>);

    const bestStrategy = Object.entries(strategies)
      .map(([name, data]) => ({ name, avgProfit: data.totalProfit / data.count }))
      .sort((a, b) => b.avgProfit - a.avgProfit)[0]?.name || 'N/D';

    return {
      totalTrades,
      totalProfit,
      totalLoss,
      netProfit: totalProfit + totalLoss,
      winrate,
      bestStrategy,
    };
  }, [data.trades]);

  return {
    trades: data.trades,
    journalNotes: data.journalNotes,
    addTrade,
    updateTrade,
    deleteTrade,
    updateJournalNotes,
    resetData,
    stats,
    appData: data
  };
};