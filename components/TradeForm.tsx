import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trade, TradeType } from '../types';

interface TradeFormProps {
  addTrade: (trade: Omit<Trade, 'id' | 'result' | 'resultPercentage'>) => void;
}

export const TradeForm: React.FC<TradeFormProps> = ({ addTrade }) => {
  const navigate = useNavigate();
  const [pair, setPair] = useState('');
  const [type, setType] = useState<TradeType>('Long');
  const [entryPrice, setEntryPrice] = useState('');
  const [exitPrice, setExitPrice] = useState('');
  const [capital, setCapital] = useState('');
  const [leverage, setLeverage] = useState('10');
  const [stopLoss, setStopLoss] = useState('');
  const [strategy, setStrategy] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pair || !entryPrice || !exitPrice || !capital || !leverage || !stopLoss || !strategy) {
      alert('Por favor, preencha todos os campos obrigatórios');
      return;
    }
    
    addTrade({
      pair: pair.toUpperCase(),
      type,
      entryPrice: parseFloat(entryPrice),
      exitPrice: parseFloat(exitPrice),
      capital: parseFloat(capital),
      leverage: parseFloat(leverage),
      stopLoss: parseFloat(stopLoss),
      strategy,
      date,
      notes,
    });
    
    navigate('/');
  };

  const inputClass = "w-full bg-black/40 backdrop-blur-sm border-2 border-purple-500/30 rounded-lg py-2 px-3 sm:px-4 text-sm sm:text-base text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors duration-300";
  const labelClass = "block text-xs sm:text-sm font-medium text-gray-400 mb-1.5 sm:mb-2";

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="space-y-4 sm:space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <div>
          <label htmlFor="pair" className={labelClass}>Par (ex: BTC/USDT) *</label>
          <input type="text" id="pair" value={pair} onChange={(e) => setPair(e.target.value)} className={inputClass} required placeholder="BTC/USDT" />
        </div>
        <div>
          <label htmlFor="type" className={labelClass}>Tipo de Operação *</label>
          <select id="type" value={type} onChange={(e) => setType(e.target.value as TradeType)} className={inputClass}>
            <option value="Long">Long (Compra)</option>
            <option value="Short">Short (Venda)</option>
          </select>
        </div>
        <div>
          <label htmlFor="entryPrice" className={labelClass}>Preço de Entrada *</label>
          <input type="number" step="any" id="entryPrice" value={entryPrice} onChange={(e) => setEntryPrice(e.target.value)} className={inputClass} required placeholder="0.00" />
        </div>
        <div>
          <label htmlFor="exitPrice" className={labelClass}>Preço de Saída *</label>
          <input type="number" step="any" id="exitPrice" value={exitPrice} onChange={(e) => setExitPrice(e.target.value)} className={inputClass} required placeholder="0.00" />
        </div>
        <div>
          <label htmlFor="stopLoss" className={labelClass}>Stop Loss *</label>
          <input type="number" step="any" id="stopLoss" value={stopLoss} onChange={(e) => setStopLoss(e.target.value)} className={inputClass} required placeholder="0.00" />
        </div>
        <div>
          <label htmlFor="capital" className={labelClass}>Capital Investido (USD) *</label>
          <input type="number" step="any" id="capital" value={capital} onChange={(e) => setCapital(e.target.value)} className={inputClass} required placeholder="100.00" />
        </div>
        <div>
          <label htmlFor="leverage" className={labelClass}>Alavancagem *</label>
          <input type="number" step="1" min="1" max="125" id="leverage" value={leverage} onChange={(e) => setLeverage(e.target.value)} className={inputClass} required placeholder="10" />
        </div>
        <div>
          <label htmlFor="strategy" className={labelClass}>Estratégia *</label>
          <input type="text" id="strategy" value={strategy} onChange={(e) => setStrategy(e.target.value)} className={inputClass} required placeholder="Wyckoff, SMC, etc" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="date" className={labelClass}>Data da Operação *</label>
          <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} required />
        </div>
      </div>

      <div>
        <label htmlFor="notes" className={labelClass}>Observações e Análise</label>
        <textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} className={`${inputClass} h-24`} placeholder="Descreva o contexto do mercado, emoções, lições aprendidas..." />
      </div>

      <div>
        <motion.button
          type="submit"
          className="w-full font-bold py-2.5 sm:py-3 px-4 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white transition-all duration-300 shadow-[0_0_10px_rgba(255,0,255,0.4)] text-sm sm:text-base"
          whileHover={{ scale: 1.02, boxShadow: '0 0 20px #FF00FF' }}
          whileTap={{ scale: 0.98 }}
        >
          Salvar Negociação
        </motion.button>
      </div>
    </motion.form>
  );
};