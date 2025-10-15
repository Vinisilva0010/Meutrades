import React from 'react';
import { Trade } from '../types';
import { motion } from 'framer-motion';

interface TradeCardProps {
  trade: Trade;
  onClick: () => void;
  onEdit: (e: React.MouseEvent) => void;
}

export const TradeCard: React.FC<TradeCardProps> = ({ trade, onClick, onEdit }) => {
  const isWin = trade.result > 0;
  const resultColor = isWin ? 'text-green-400' : 'text-red-500';
  const resultBorder = isWin ? 'from-green-500/50 to-cyan-500/50' : 'from-red-500/50 to-pink-500/50';
  const resultTextGlow = isWin ? 'shadow-[0_0_8px_#22c55e]' : 'shadow-[0_0_8px_#ef4444]';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`p-[2px] rounded-xl bg-gradient-to-r ${resultBorder} cursor-pointer group`}
    >
      <div className="bg-[#101018] p-4 rounded-lg transition-colors duration-300 group-hover:bg-[#181820]">
        <div className="flex justify-between items-start">
          <div>
            <span className={`px-2 py-1 rounded-full text-xs font-bold ${trade.type === 'Comprar' ? 'bg-cyan-900 text-cyan-300' : 'bg-pink-900 text-pink-300'}`}>{trade.type.toUpperCase()}</span>
            <p className="font-bold text-xl neon-text-blue mt-2">{trade.pair}</p>
            <p className="text-sm text-gray-400">{trade.strategy}</p>
          </div>
          <div className="text-right flex flex-col items-end">
             <p className={`font-bold text-2xl ${resultColor} ${resultTextGlow}`}>
               {isWin ? '+' : ''}{trade.result.toFixed(2)}
             </p>
             <p className="text-xs text-gray-500">{new Date(trade.date).toLocaleDateString()}</p>
             <motion.button
                onClick={onEdit}
                className="mt-2 bg-purple-500/20 text-purple-300 hover:bg-purple-500/50 hover:text-white px-3 py-1 rounded-md text-sm transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
             >
                Editar
             </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};