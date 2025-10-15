import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTrades } from '../hooks/useTrades';
import { TradeCard } from '../components/TradeCard';
import { Trade } from '../types';
import { EditTradeModal } from '../components/EditTradeModal';

const TradeDetailModal: React.FC<{ trade: Trade; onClose: () => void }> = ({ trade, onClose }) => {
  const isWin = trade.result > 0;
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
        className="p-[2px] rounded-xl bg-gradient-to-br from-cyan-500 to-purple-500 w-full max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0f0f18] rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold neon-text-purple">{trade.pair}</h2>
              <button onClick={onClose} className="text-2xl">&times;</button>
          </div>
          <div className="space-y-3 text-gray-300">
            <p><strong>Tipo:</strong> {trade.type}</p>
            <p><strong>Data:</strong> {new Date(trade.date).toLocaleString()}</p>
            <p><strong>Estratégia:</strong> {trade.strategy}</p>
            <p><strong>Preço de Entrada:</strong> ${trade.entryPrice.toFixed(2)}</p>
            <p><strong>Preço de Saída:</strong> ${trade.exitPrice.toFixed(2)}</p>
            <p><strong>Resultado:</strong> <span className={isWin ? 'text-green-400' : 'text-red-500'}>{trade.result.toFixed(2)}</span></p>
            <p className="mt-2 pt-2 border-t border-purple-500/20"><strong>Anotações:</strong></p>
            <p className="bg-black/30 p-3 rounded text-gray-300 min-h-[50px]">{trade.notes || 'Nenhuma anotação para esta negociação.'}</p>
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
            className="container mx-auto px-4 py-8"
        >
            <h1 className="text-4xl font-bold mb-8 neon-text-purple">Histórico de Negociações</h1>

            <div className="flex flex-col sm:flex-row gap-4 mb-6 p-4 bg-black/30 rounded-lg border border-cyan-500/20">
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