import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTrades } from '../hooks/useTrades';
import { TradeCard } from '../components/TradeCard';
import { Trade } from '../types';
import { EditTradeModal } from '../components/EditTradeModal';

const TradeDetailModal: React.FC<{ trade: Trade; onClose: () => void }> = ({ trade, onClose }) => {
  const isWin = trade.result > 0;
  const priceMove = ((trade.exitPrice - trade.entryPrice) / trade.entryPrice * 100).toFixed(2);
  const stopDistance = trade.type === 'Long' 
    ? ((trade.entryPrice - trade.stopLoss) / trade.entryPrice * 100).toFixed(2)
    : ((trade.stopLoss - trade.entryPrice) / trade.entryPrice * 100).toFixed(2);
    
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="p-[2px] rounded-xl bg-gradient-to-br from-cyan-500 to-purple-500 w-full max-w-2xl max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0f0f18] rounded-lg p-4 sm:p-6">
          <div className="flex justify-between items-center mb-3 sm:mb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold neon-text-purple">{trade.pair}</h2>
                <div className="flex gap-2 mt-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${trade.type === 'Long' ? 'bg-green-900/50 text-green-300' : 'bg-red-900/50 text-red-300'}`}>
                    {trade.type}
                  </span>
                  <span className="px-2 py-1 rounded-full text-xs font-bold bg-purple-900/50 text-purple-300">
                    {trade.leverage}x
                  </span>
                </div>
              </div>
              <button onClick={onClose} className="text-3xl leading-none hover:text-purple-400 transition-colors">&times;</button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
            <div className="bg-black/30 p-3 rounded-lg">
              <p className="text-xs text-gray-500 mb-1">Resultado</p>
              <p className={`text-2xl font-bold ${isWin ? 'text-green-400' : 'text-red-500'}`}>
                {isWin ? '+' : ''}${trade.result.toFixed(2)}
              </p>
              <p className={`text-sm ${isWin ? 'text-green-400' : 'text-red-500'}`}>
                {isWin ? '+' : ''}{trade.resultPercentage.toFixed(2)}% ROI
              </p>
            </div>
            
            <div className="bg-black/30 p-3 rounded-lg">
              <p className="text-xs text-gray-500 mb-1">Capital Investido</p>
              <p className="text-2xl font-bold text-cyan-400">${trade.capital.toFixed(2)}</p>
              <p className="text-sm text-gray-400">Alavancagem: {trade.leverage}x</p>
            </div>
          </div>

          <div className="space-y-2 text-gray-300 text-sm sm:text-base">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-gray-500 text-xs">Preço de Entrada</p>
                <p className="font-semibold">${trade.entryPrice.toFixed(4)}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs">Preço de Saída</p>
                <p className="font-semibold">${trade.exitPrice.toFixed(4)}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs">Stop Loss</p>
                <p className="font-semibold text-red-400">${trade.stopLoss.toFixed(4)}</p>
                <p className="text-xs text-gray-500">({stopDistance}%)</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs">Movimentação</p>
                <p className={`font-semibold ${parseFloat(priceMove) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {parseFloat(priceMove) >= 0 ? '+' : ''}{priceMove}%
                </p>
              </div>
            </div>
            
            <div className="pt-3 border-t border-purple-500/20">
              <p className="text-gray-500 text-xs">Estratégia</p>
              <p className="font-semibold">{trade.strategy}</p>
            </div>
            
            <div>
              <p className="text-gray-500 text-xs">Data da Operação</p>
              <p>{new Date(trade.date).toLocaleString()}</p>
            </div>
            
            <div className="pt-3 border-t border-purple-500/20">
              <p className="text-gray-500 text-xs mb-2">Observações e Análise</p>
              <p className="bg-black/30 p-3 rounded text-gray-300 min-h-[50px] text-sm leading-relaxed">
                {trade.notes || 'Nenhuma anotação para esta negociação.'}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};


export const TradesPage: React.FC = () => {
    const { trades, updateTrade, deleteTrade } = useTrades();
    const [selectedTrade, setSelectedTrade] = useState<Trade | null>(null);
    const [editingTrade, setEditingTrade] = useState<Trade | null>(null);
    const [filter, setFilter] = useState({ pair: '', result: 'all' });

    const filteredTrades = useMemo(() => {
        return trades.filter(trade => {
            const pairMatch = trade.pair.toLowerCase().includes(filter.pair.toLowerCase());
            const resultMatch = filter.result === 'all' ||
                (filter.result === 'win' && trade.result > 0) ||
                (filter.result === 'loss' && trade.result <= 0);
            return pairMatch && resultMatch;
        });
    }, [trades, filter]);
    
    const handleSaveTrade = (updatedTrade: Trade) => {
      updateTrade(updatedTrade);
      setEditingTrade(null);
    };

    const handleDeleteTrade = (tradeId: string) => {
        deleteTrade(tradeId);
        setEditingTrade(null);
    };

    const inputClass = "bg-black/40 backdrop-blur-sm border-2 border-cyan-500/30 rounded-lg py-2 px-4 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors duration-300";

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="container mx-auto px-3 sm:px-4 py-6 sm:py-8"
        >
            <h1 className="text-3xl sm:text-4xl font-bold mb-6 sm:mb-8 neon-text-purple">Histórico de Negociações</h1>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 p-3 sm:p-4 bg-black/30 rounded-lg border border-cyan-500/20">
                <input
                    type="text"
                    placeholder="Filtrar por par..."
                    value={filter.pair}
                    onChange={(e) => setFilter({ ...filter, pair: e.target.value })}
                    className={`${inputClass} w-full sm:flex-grow`}
                />
                <select
                    value={filter.result}
                    onChange={(e) => setFilter({ ...filter, result: e.target.value })}
                    className={`${inputClass} w-full sm:w-auto`}
                >
                    <option value="all">Todos os Resultados</option>
                    <option value="win">Ganhos</option>
                    <option value="loss">Perdas</option>
                </select>
            </div>
            
            <div className="space-y-4">
                <AnimatePresence>
                    {filteredTrades.map(trade => (
                        <TradeCard 
                            key={trade.id} 
                            trade={trade} 
                            onClick={() => setSelectedTrade(trade)}
                            onEdit={(e) => {
                                e.stopPropagation();
                                setEditingTrade(trade);
                            }} 
                        />
                    ))}
                </AnimatePresence>
                {filteredTrades.length === 0 && <p className="text-center text-gray-500 mt-8">Nenhuma negociação corresponde aos seus filtros.</p>}
            </div>

            <AnimatePresence>
                {selectedTrade && <TradeDetailModal trade={selectedTrade} onClose={() => setSelectedTrade(null)} />}
            </AnimatePresence>

            <AnimatePresence>
                {editingTrade && (
                  <EditTradeModal 
                    trade={editingTrade}
                    onClose={() => setEditingTrade(null)}
                    onSave={handleSaveTrade}
                    onDelete={handleDeleteTrade}
                  />
                )}
            </AnimatePresence>
        </motion.div>
    );
};