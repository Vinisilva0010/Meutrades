import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useTrades } from '../hooks/useTrades';
import { debounce } from 'lodash';

export const NotesPage: React.FC = () => {
    const { journalNotes, updateJournalNotes } = useTrades();
    const [notes, setNotes] = useState(journalNotes);
    const [isSaving, setIsSaving] = useState(false);

    // Debounce the update function
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const debouncedUpdate = useCallback(
        debounce((newNotes: string) => {
            updateJournalNotes(newNotes);
            setIsSaving(false);
        }, 1000), 
        [updateJournalNotes]
    );

    useEffect(() => {
        // Cleanup on unmount
        return () => {
            debouncedUpdate.cancel();
        };
    }, [debouncedUpdate]);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setNotes(e.target.value);
        setIsSaving(true);
        debouncedUpdate(e.target.value);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="container mx-auto px-3 sm:px-4 py-6 sm:py-8 h-full flex flex-col"
        >
            <div className="flex justify-between items-center mb-6 sm:mb-8 gap-2">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold neon-text-purple">Diário do Trader</h1>
                <div className={`text-xs sm:text-sm transition-opacity duration-500 ${isSaving ? 'opacity-100' : 'opacity-0'}`}>
                    <span className="neon-text-blue">Salvando...</span>
                </div>
            </div>

            <div className="flex-grow p-[2px] rounded-xl bg-gradient-to-br from-cyan-500/50 via-purple-500/50 to-pink-500/50 animated-gradient">
                <textarea
                    value={notes}
                    onChange={handleChange}
                    placeholder="Escreva seus pensamentos, aprendizados e reflexões..."
                    className="w-full h-full bg-[#0a0a0f] p-3 sm:p-4 rounded-lg text-base sm:text-lg leading-relaxed text-gray-200 resize-none focus:outline-none focus:ring-2 focus:ring-[#00FFFF] font-mono"
                    style={{ minHeight: '60vh' }}
                />
            </div>
        </motion.div>
    );
};