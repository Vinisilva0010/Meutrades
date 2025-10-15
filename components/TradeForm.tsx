import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trade, TradeType } from '../types';

interface TradeFormProps {
  addTrade: (trade: Omit<Trade, 'id' | 'result'>) => void;
}

export const TradeForm: React.FC<TradeFormProps> = ({ addTrade }) => {
  const navigate = useNavigate();
  const [pair, setPair] = useState('');
  const [type, setType] = useState<TradeType>('Comprar');
  const [entryPrice, setEntryPrice] = useState('');
  const [exitPrice, setExitPrice] = useState('');
  const [strategy, setStrategy] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pair || !entryPrice || !exitPrice || !strategy) {
      alert('Por favor, preencha todos os campos obrigatórios');
      return;
    }
    
    addTrade({
      pair: pair.toUpperCase(),
      type,
      entryPrice: parseFloat(entryPrice),
      exitPrice: parseFloat(exitPrice),
      strategy,
      date,
      notes,
    });
    
    navigate('/');
  };

  const inputClass = "w-full bg-black/40 backdrop-blur-sm border-2 border-purple-500/30 rounded-lg py-2 px-4 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors duration-300";
  const labelClass = "block text-sm font-medium text-gray-400 mb-2";

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="pair" className={labelClass}>Par (ex: BTC/USDT)</label>
          <input type="text" id="pair" value={pair} onChange={(e) => setPair(e.target.value)} className={inputClass} required />
        </div>
        <div>
          <label htmlFor="type" className={labelClass}>Tipo</label>
          <select id="type" value={type} onChange={(e) => setType(e.target.value as TradeType)} className={inputClass}>
            <option>Comprar</option>
            <option>Vender</option>
          </select>
        </div>
        <div>
          <label htmlFor="entryPrice" className={labelClass}>Preço de Entrada</label>
          <input type="number" step="any" id="entryPrice" value={entryPrice} onChange={(e) => setEntryPrice(e.target.value)} className={inputClass} required />
        </div>
        <div>
          <label htmlFor="exitPrice" className={labelClass}>Preço de Saída</label>
          <input type="number" step="any" id="exitPrice" value={exitPrice} onChange={(e) => setExitPrice(e.target.value)} className={inputClass} required />
        </div>
        <div>
          <label htmlFor="strategy" className={labelClass}>Estratégia</label>
          <input type="text" id="strategy" value={strategy} onChange={(e) => setStrategy(e.target.value)} className={inputClass} required placeholder="ex: Wyckoff, SMC" />
        </div>
        <div>
          <label htmlFor="date" className={labelClass}>Data</label>
          <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} required />
        </div>
      </div>

      <div>
        <label htmlFor="notes" className={labelClass}>Observações</label>
        <textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} className={`${inputClass} h-24`} />
      </div>

      <div>
        <motion.button
          type="submit"
          className="w-full font-bold py-3 px-4 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white transition-all duration-300 shadow-[0_0_10px_rgba(255,0,255,0.4)]"
          whileHover={{ scale: 1.02, boxShadow: '0 0 20px #FF00FF' }}
          whileTap={{ scale: 0.98 }}
        >
          Salvar Negociação
        </motion.button>
      </div>
    </motion.form>
  );
};