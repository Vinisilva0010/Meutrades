import React from 'react';
import { motion } from 'framer-motion';
import { TradeForm } from '../components/TradeForm';
import { useTrades } from '../hooks/useTrades';

export const NewTradePage: React.FC = () => {
    const { addTrade } = useTrades();

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="container mx-auto px-3 sm:px-4 py-6 sm:py-8"
        >
            <h1 className="text-3xl sm:text-4xl font-bold mb-6 sm:mb-8 neon-text-purple">Nova Negociação</h1>

            <motion.div
                className="max-w-4xl mx-auto p-[2px] rounded-xl bg-gradient-to-br from-pink-500/50 to-purple-500/50"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="bg-[#0f0f18] p-4 sm:p-6 md:p-8 rounded-lg">
                <TradeForm addTrade={addTrade} />
              </div>
            </motion.div>
        </motion.div>
    );
};