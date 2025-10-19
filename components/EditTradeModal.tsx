import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trade, TradeType } from '../types';

interface EditTradeModalProps {
  trade: Trade;
  onClose: () => void;
  onSave: (trade: Trade) => void;
  onDelete: (tradeId: string) => void;
}

export const EditTradeModal: React.FC<EditTradeModalProps> = ({ trade, onClose, onSave, onDelete }) => {
  const [formData, setFormData] = useState<Trade>(trade);

  useEffect(() => {
    setFormData(trade);
  }, [trade]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };
  
  const handleNumericChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    // Allow empty string for clearing input, default to 0 if invalid
    setFormData(prev => ({ ...prev, [id]: value === '' ? '' : parseFloat(value) || 0 }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      entryPrice: Number(formData.entryPrice),
      exitPrice: Number(formData.exitPrice),
      capital: Number(formData.capital),
      leverage: Number(formData.leverage),
      stopLoss: Number(formData.stopLoss),
    });
    onClose();
  };
  
  const handleDelete = () => {
    if (window.confirm("Tem certeza que deseja excluir esta negociação?")) {
        onDelete(trade.id);
        onClose();
    }
  }

  const inputClass = "w-full bg-black/40 backdrop-blur-sm border-2 border-purple-500/30 rounded-lg py-2 px-4 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors duration-300";
  const labelClass = "block text-sm font-medium text-gray-400 mb-2";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[100] p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="p-[2px] rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 w-full max-w-2xl max-h-[95vh] sm:max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0f0f18] rounded-lg p-4 sm:p-6 overflow-y-auto flex-1">
            <div className="flex justify-between items-center mb-4 sm:mb-6 sticky top-0 bg-[#0f0f18] pb-2 z-10">
                <h2 className="text-xl sm:text-2xl font-bold neon-text-purple">Editar Negociação</h2>
                <button onClick={onClose} className="text-3xl leading-none hover:text-purple-400 transition-colors">&times;</button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                        <label htmlFor="pair" className={labelClass}>Par *</label>
                        <input type="text" id="pair" value={formData.pair} onChange={handleChange} className={inputClass} required />
                    </div>
                    <div>
                        <label htmlFor="type" className={labelClass}>Tipo *</label>
                        <select id="type" name="type" value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value as TradeType})} className={inputClass}>
                            <option value="Long">Long (Compra)</option>
                            <option value="Short">Short (Venda)</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="entryPrice" className={labelClass}>Preço de Entrada *</label>
                        <input type="number" step="any" id="entryPrice" value={formData.entryPrice} onChange={handleNumericChange} className={inputClass} required />
                    </div>
                    <div>
                        <label htmlFor="exitPrice" className={labelClass}>Preço de Saída *</label>
                        <input type="number" step="any" id="exitPrice" value={formData.exitPrice} onChange={handleNumericChange} className={inputClass} required />
                    </div>
                    <div>
                        <label htmlFor="stopLoss" className={labelClass}>Stop Loss *</label>
                        <input type="number" step="any" id="stopLoss" value={formData.stopLoss} onChange={handleNumericChange} className={inputClass} required />
                    </div>
                    <div>
                        <label htmlFor="capital" className={labelClass}>Capital Investido (USD) *</label>
                        <input type="number" step="any" id="capital" value={formData.capital} onChange={handleNumericChange} className={inputClass} required />
                    </div>
                    <div>
                        <label htmlFor="leverage" className={labelClass}>Alavancagem *</label>
                        <input type="number" step="1" min="1" max="125" id="leverage" value={formData.leverage} onChange={handleNumericChange} className={inputClass} required />
                    </div>
                    <div>
                        <label htmlFor="strategy" className={labelClass}>Estratégia *</label>
                        <input type="text" id="strategy" value={formData.strategy} onChange={handleChange} className={inputClass} required />
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="date" className={labelClass}>Data *</label>
                        <input type="date" id="date" value={new Date(formData.date).toISOString().split('T')[0]} onChange={handleChange} className={inputClass} required />
                    </div>
                </div>

                <div>
                    <label htmlFor="notes" className={labelClass}>Observações e Análise</label>
                    <textarea id="notes" value={formData.notes} onChange={handleChange} className={`${inputClass} h-16 sm:h-20`} />
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center pt-3 sm:pt-4 gap-3 sm:gap-4">
                    <motion.button
                        type="button"
                        onClick={handleDelete}
                        className="w-full sm:w-auto font-bold py-2 px-4 rounded-lg bg-red-600/20 border border-red-500 text-red-400 transition-all duration-300 hover:bg-red-500 hover:text-white text-sm sm:text-base"
                        whileHover={{ scale: 1.05, shadow: '0 0 15px #ef4444' }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Excluir
                    </motion.button>
                    <motion.button
                        type="submit"
                        className="w-full sm:w-auto font-bold py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white transition-all duration-300 shadow-[0_0_10px_rgba(255,0,255,0.4)] text-sm sm:text-base"
                        whileHover={{ scale: 1.02, boxShadow: '0 0 20px #FF00FF' }}
                        whileTap={{ scale: 0.98 }}
                    >
                        Salvar
                    </motion.button>
                </div>
            </form>
        </div>
      </motion.div>
    </motion.div>
  );
};