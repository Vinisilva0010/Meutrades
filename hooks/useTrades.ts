

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Trade, AppData } from '../types';
import { loadData, saveData } from '../utils/storage';

export const useTrades = () => {
  const [data, setData] = useState<AppData>(loadData());

  useEffect(() => {
    saveData(data);
  }, [data]);

  const addTrade = useCallback((newTrade: Omit<Trade, 'id' | 'result' | 'resultPercentage'>) => {
    // Calcular o resultado em USD considerando alavancagem
    const priceChange = newTrade.type === 'Long'
      ? (newTrade.exitPrice - newTrade.entryPrice) / newTrade.entryPrice
      : (newTrade.entryPrice - newTrade.exitPrice) / newTrade.entryPrice;
    
    const result = priceChange * newTrade.capital * newTrade.leverage;
    const resultPercentage = (result / newTrade.capital) * 100;

    const tradeWithId: Trade = {
      ...newTrade,
      id: new Date().toISOString() + Math.random(),
      result: parseFloat(result.toFixed(2)),
      resultPercentage: parseFloat(resultPercentage.toFixed(2)),
    };

    setData(prevData => ({
      ...prevData,
      trades: [tradeWithId, ...prevData.trades],
    }));
  }, []);

  const updateTrade = useCallback((updatedTrade: Trade) => {
    // Recalcular o resultado em USD considerando alavancagem
    const priceChange = updatedTrade.type === 'Long'
      ? (updatedTrade.exitPrice - updatedTrade.entryPrice) / updatedTrade.entryPrice
      : (updatedTrade.entryPrice - updatedTrade.exitPrice) / updatedTrade.entryPrice;
    
    const result = priceChange * updatedTrade.capital * updatedTrade.leverage;
    const resultPercentage = (result / updatedTrade.capital) * 100;

    const newTradeWithResult = { 
      ...updatedTrade, 
      result: parseFloat(result.toFixed(2)),
      resultPercentage: parseFloat(resultPercentage.toFixed(2))
    };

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
    const netProfit = totalProfit + totalLoss;
    const winrate = totalTrades > 0 ? (wins.length / totalTrades) * 100 : 0;
    
    // Capital total investido
    const totalCapitalInvested = data.trades.reduce((acc, t) => acc + t.capital, 0);
    
    // ROI médio (retorno sobre investimento)
    const avgROI = totalTrades > 0 
      ? data.trades.reduce((acc, t) => acc + t.resultPercentage, 0) / totalTrades 
      : 0;
    
    // Volume total negociado (capital * alavancagem)
    const totalVolume = data.trades.reduce((acc, t) => acc + (t.capital * t.leverage), 0);
    
    // Estatísticas por tipo (Long/Short)
    const longTrades = data.trades.filter(t => t.type === 'Long');
    const shortTrades = data.trades.filter(t => t.type === 'Short');
    
    const longWinrate = longTrades.length > 0 
      ? (longTrades.filter(t => t.result > 0).length / longTrades.length) * 100 
      : 0;
    const shortWinrate = shortTrades.length > 0 
      ? (shortTrades.filter(t => t.result > 0).length / shortTrades.length) * 100 
      : 0;
    
    const longProfit = longTrades.reduce((acc, t) => acc + t.result, 0);
    const shortProfit = shortTrades.reduce((acc, t) => acc + t.result, 0);
    
    // Melhor e pior trade
    const bestTrade = data.trades.length > 0 
      ? data.trades.reduce((best, trade) => trade.result > best.result ? trade : best, data.trades[0])
      : null;
    const worstTrade = data.trades.length > 0 
      ? data.trades.reduce((worst, trade) => trade.result < worst.result ? trade : worst, data.trades[0])
      : null;
    
    // Estratégias
    const strategies = data.trades.reduce((acc, trade) => {
      if (!acc[trade.strategy]) {
        acc[trade.strategy] = { totalProfit: 0, count: 0 };
      }
      acc[trade.strategy].totalProfit += trade.result;
      acc[trade.strategy].count += 1;
      return acc;
    }, {} as Record<string, { totalProfit: number; count: number }>);

    const bestStrategy = Object.entries(strategies)
      .map(([name, stratData]) => ({ 
        name, 
        avgProfit: (stratData as {totalProfit: number; count: number}).totalProfit / (stratData as {totalProfit: number; count: number}).count 
      }))
      .sort((a, b) => b.avgProfit - a.avgProfit)[0]?.name || 'N/D';

    return {
      totalTrades,
      totalProfit,
      totalLoss,
      netProfit,
      winrate,
      bestStrategy,
      totalCapitalInvested,
      avgROI,
      totalVolume,
      longTrades: longTrades.length,
      shortTrades: shortTrades.length,
      longWinrate,
      shortWinrate,
      longProfit,
      shortProfit,
      bestTrade,
      worstTrade,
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