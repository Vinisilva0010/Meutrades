import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { StatsCard } from '../components/StatsCard';
import { useTrades } from '../hooks/useTrades';
import { Trade } from '../types';

// Icons
const ArrowUpIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>;
const ArrowDownIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" /></svg>;
const ChartBarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const TrophyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>;
const PercentIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>;

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        const isProfit = payload[0].value > 0;
        return (
            <div className="bg-[#0a0a0f]/80 backdrop-blur-sm border border-[#00FFFF]/50 p-3 rounded-lg">
                <p className="label text-gray-400">{`${label}`}</p>
                <p className={`intro ${isProfit ? 'text-green-400' : 'text-red-500'}`}>
                    {`Lucro/Prejuízo: ${payload[0].value.toFixed(2)}`}
                </p>
            </div>
        );
    }
    return null;
};

export const DashboardPage: React.FC = () => {
    const { stats, trades } = useTrades();
    const navigate = useNavigate();

    const chartData = useMemo(() => {
        const dailyData = trades.reduce((acc, trade) => {
            const date = new Date(trade.date).toLocaleDateString();
            if (!acc[date]) {
                acc[date] = 0;
            }
            acc[date] += trade.result;
            return acc;
        }, {} as Record<string, number>);

        return Object.entries(dailyData)
            .map(([date, profit]) => ({ date, profit }))
            .sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }, [trades]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="container mx-auto px-3 sm:px-4 py-6 sm:py-8"
        >
            <h1 className="text-3xl sm:text-4xl font-bold mb-6 sm:mb-8 neon-text-purple">Painel de Análise</h1>

            {/* Estatísticas principais */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
                <StatsCard 
                  title="Lucro Líquido" 
                  value={`${stats.netProfit >= 0 ? '+' : ''}$${stats.netProfit.toFixed(2)}`} 
                  icon={stats.netProfit >= 0 ? <ArrowUpIcon /> : <ArrowDownIcon />} 
                  color={stats.netProfit >= 0 ? "blue" : "pink"} 
                  delay={0.1} 
                />
                <StatsCard 
                  title="ROI Médio" 
                  value={`${stats.avgROI >= 0 ? '+' : ''}${stats.avgROI.toFixed(2)}%`} 
                  icon={<PercentIcon />} 
                  color="purple" 
                  delay={0.2} 
                />
                <StatsCard 
                  title="Taxa de Acerto" 
                  value={`${stats.winrate.toFixed(1)}%`} 
                  icon={<ChartBarIcon />} 
                  color="blue" 
                  delay={0.3} 
                />
                <StatsCard 
                  title="Melhor Estratégia" 
                  value={stats.bestStrategy} 
                  icon={<TrophyIcon />} 
                  color="purple" 
                  delay={0.4} 
                />
            </div>

            {/* Estatísticas Long vs Short */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 sm:mb-8">
              <motion.div
                className="p-[2px] rounded-xl bg-gradient-to-br from-green-500/50 to-cyan-500/50"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <div className="bg-[#0f0f18] p-3 sm:p-4 rounded-lg">
                  <h3 className="text-sm sm:text-base font-bold text-green-400 mb-2 sm:mb-3">Posições LONG</h3>
                  <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Total de Trades:</span>
                      <span className="text-gray-200 font-semibold">{stats.longTrades}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Taxa de Acerto:</span>
                      <span className="text-green-400 font-semibold">{stats.longWinrate.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Lucro/Prejuízo:</span>
                      <span className={`font-bold ${stats.longProfit >= 0 ? 'text-green-400' : 'text-red-500'}`}>
                        {stats.longProfit >= 0 ? '+' : ''}${stats.longProfit.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="p-[2px] rounded-xl bg-gradient-to-br from-red-500/50 to-pink-500/50"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <div className="bg-[#0f0f18] p-3 sm:p-4 rounded-lg">
                  <h3 className="text-sm sm:text-base font-bold text-red-400 mb-2 sm:mb-3">Posições SHORT</h3>
                  <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Total de Trades:</span>
                      <span className="text-gray-200 font-semibold">{stats.shortTrades}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Taxa de Acerto:</span>
                      <span className="text-red-400 font-semibold">{stats.shortWinrate.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Lucro/Prejuízo:</span>
                      <span className={`font-bold ${stats.shortProfit >= 0 ? 'text-green-400' : 'text-red-500'}`}>
                        {stats.shortProfit >= 0 ? '+' : ''}${stats.shortProfit.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            <motion.div 
                className="p-[2px] rounded-xl bg-gradient-to-br from-cyan-500/50 to-purple-500/50"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
            >
                <div className="bg-[#0f0f18] p-3 sm:p-4 rounded-lg">
                    <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 neon-text-blue">Desempenho</h2>
                    <div style={{ width: '100%', height: 250 }} className="sm:h-[300px]">
                        <ResponsiveContainer>
                            <BarChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 255, 255, 0.1)" />
                                <XAxis dataKey="date" stroke="#888" fontSize={10} tick={{ fontSize: 10 }} />
                                <YAxis stroke="#888" fontSize={10} tick={{ fontSize: 10 }} />
                                <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(155, 77, 255, 0.1)'}}/>
                                <Bar dataKey="profit">
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.profit > 0 ? '#22c55e' : '#ef4444'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </motion.div>

            <motion.button
                onClick={() => navigate('/new-trade')}
                className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 text-white flex items-center justify-center text-3xl sm:text-4xl font-bold shadow-lg z-40"
                whileHover={{ scale: 1.1, rotate: 90, boxShadow: '0 0 30px rgba(0, 255, 255, 1)' }}
                whileTap={{ scale: 0.9 }}
                animate={{
                    scale: [1, 1.05, 1],
                    boxShadow: ['0 0 15px rgba(0, 255, 255, 0.5)', '0 0 25px rgba(0, 255, 255, 0.8)', '0 0 15px rgba(0, 255, 255, 0.5)'],
                }}
                transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    repeatType: 'loop'
                }}
                aria-label="Adicionar nova negociação"
            >
                +
            </motion.button>
        </motion.div>
    );
};