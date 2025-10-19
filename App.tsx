import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { DashboardPage } from './pages/DashboardPage';
import { NewTradePage } from './pages/NewTradePage';
import { TradesPage } from './pages/TradesPage';
import { NotesPage } from './pages/NotesPage';
import { useTrades } from './hooks/useTrades';
import { AppData } from './types';
import { exportData } from './utils/storage';
import { InstallButton } from './components/InstallButton';

interface AppContextType {
    trades: AppData['trades'];
    journalNotes: string;
    addTrade: (trade: Omit<AppData['trades'][0], 'id' | 'result'>) => void;
    updateJournalNotes: (notes: string) => void;
    resetData: () => void;
    stats: any;
    appData: AppData;
}

// Although we are using a hook, creating context allows for easier extension later if needed.
const AppContext = React.createContext<AppContextType | null>(null);

export const useApp = () => {
    const context = React.useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
};

const AnimatedRoutes = () => {
    const location = useLocation();
    const tradeData = useTrades();

    return (
        <AppContext.Provider value={tradeData}>
             <div className="pt-16 min-h-screen pb-16 sm:pb-4">
                 <AnimatePresence mode="wait" key={location.pathname}>
                    <Routes location={location}>
                        <Route path="/" element={<DashboardPage />} />
                        <Route path="/new-trade" element={<NewTradePage />} />
                        <Route path="/trades" element={<TradesPage />} />
                        <Route path="/notes" element={<NotesPage />} />
                    </Routes>
                </AnimatePresence>
             </div>
        </AppContext.Provider>
    );
}

const Settings: React.FC = () => {
    const { resetData, appData } = useTrades();
    return (
        <motion.div 
            className="fixed bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-auto p-[2px] rounded-xl bg-gradient-to-r from-purple-500/50 to-cyan-500/50 z-30"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
        >
            <div className="bg-[#0f0f18]/90 backdrop-blur-md p-2 sm:p-3 rounded-lg text-xs flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <button onClick={() => exportData(appData, 'json')} className="px-2 sm:px-3 py-1 rounded-md bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/40 transition-colors whitespace-nowrap text-[10px] sm:text-xs">JSON</button>
                <button onClick={() => exportData(appData, 'csv')} className="px-2 sm:px-3 py-1 rounded-md bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/40 transition-colors whitespace-nowrap text-[10px] sm:text-xs">CSV</button>
                <button onClick={resetData} className="px-2 sm:px-3 py-1 rounded-md bg-pink-500/20 text-pink-300 hover:bg-pink-500/40 transition-colors whitespace-nowrap text-[10px] sm:text-xs">Resetar</button>
                <InstallButton />
            </div>
        </motion.div>
    )
}

const App: React.FC = () => {
    return (
        <HashRouter>
            <Navbar />
            <AnimatedRoutes />
            <Settings/>
        </HashRouter>
    );
};

export default App;