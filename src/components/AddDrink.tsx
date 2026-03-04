import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DRINK_PRESETS } from '../constants';
import { useApp } from '../context';
import { uid } from '../bac';
import type { Drink } from '../types';

interface AddDrinkProps {
    visible: boolean;
    onClose: () => void;
}

type TabType = 'beer' | 'wine' | 'spirit' | 'custom';

const TAB_LABELS: { key: TabType; label: string }[] = [
    { key: 'beer', label: '🍺 Beer' },
    { key: 'wine', label: '🍷 Wine' },
    { key: 'spirit', label: '🥃 Spirit' },
    { key: 'custom', label: '🍹 Custom' },
];

export default function AddDrink({ visible, onClose }: AddDrinkProps) {
    const { addDrink } = useApp();
    const [activeTab, setActiveTab] = useState<TabType>('beer');
    const [customABV, setCustomABV] = useState('5');
    const [customVol, setCustomVol] = useState('330');
    const [customName, setCustomName] = useState('');

    function handleQuickAdd(type: 'beer' | 'wine' | 'spirit', abv: number, volume_ml: number, label: string) {
        const drink: Drink = {
            id: uid(),
            name: label,
            type,
            abv,
            volume_ml,
            timestamp: Date.now(),
        };
        addDrink(drink);
        onClose();
    }

    function handleCustomAdd() {
        const abv = Number(customABV);
        const vol = Number(customVol);
        if (abv <= 0 || abv > 100 || vol <= 0) return;
        const drink: Drink = {
            id: uid(),
            name: customName || 'Custom drink',
            type: 'custom',
            abv,
            volume_ml: vol,
            timestamp: Date.now(),
        };
        addDrink(drink);
        onClose();
    }

    const preset = DRINK_PRESETS.find((p) => p.type === activeTab);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 32, stiffness: 320 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-md bg-[#111113] border-t border-zinc-800/60 rounded-t-2xl px-5 pt-4 pb-8 safe-bottom"
                    >
                        {/* Handle */}
                        <div className="w-8 h-[3px] bg-zinc-700 rounded-full mx-auto mb-5" />

                        {/* Tabs */}
                        <div className="flex gap-0.5 mb-5 p-0.5 bg-black/60 rounded-lg overflow-x-auto">
                            {TAB_LABELS.map((tab) => (
                                <button
                                    key={tab.key}
                                    onClick={() => setActiveTab(tab.key)}
                                    className={`flex-1 py-2 px-2 rounded-md text-xs font-medium text-center transition-all whitespace-nowrap ${activeTab === tab.key
                                        ? 'bg-zinc-800 text-white'
                                        : 'text-zinc-500 active:text-zinc-300'
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Preset Strengths */}
                        {activeTab !== 'custom' && preset && (
                            <div className="grid grid-cols-3 gap-2">
                                {preset.strengths.map((s) => (
                                    <motion.button
                                        key={s.label}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => handleQuickAdd(preset.type, s.abv, s.volume_ml, `${s.label} ${preset.type}`)}
                                        className="py-4 rounded-xl border border-zinc-800/60 flex flex-col items-center gap-1 active:bg-zinc-800 transition-colors"
                                    >
                                        <span className="text-white font-bold text-sm">{s.label}</span>
                                        <span className="text-zinc-500 text-[10px] font-mono">{s.volume_ml}ml</span>
                                        <span className="text-zinc-600 text-[10px] font-mono">{s.abv}%</span>
                                    </motion.button>
                                ))}
                            </div>
                        )}

                        {/* Custom Input */}
                        {activeTab === 'custom' && (
                            <div className="flex flex-col gap-3">
                                <input
                                    type="text"
                                    value={customName}
                                    onChange={(e) => setCustomName(e.target.value)}
                                    placeholder="Drink name (optional)"
                                    className="w-full bg-black/60 border border-zinc-800 rounded-lg text-white py-2.5 px-3 text-sm focus:border-zinc-600 focus:outline-none transition-colors"
                                />
                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                        <label className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.15em] mb-1 block pl-1">
                                            ABV %
                                        </label>
                                        <input
                                            type="number"
                                            inputMode="decimal"
                                            value={customABV}
                                            onChange={(e) => setCustomABV(e.target.value)}
                                            className="w-full bg-black/60 border border-zinc-800 rounded-lg text-white py-2.5 px-3 text-center text-base font-bold focus:border-zinc-600 focus:outline-none transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.15em] mb-1 block pl-1">
                                            Volume ml
                                        </label>
                                        <input
                                            type="number"
                                            inputMode="numeric"
                                            value={customVol}
                                            onChange={(e) => setCustomVol(e.target.value)}
                                            className="w-full bg-black/60 border border-zinc-800 rounded-lg text-white py-2.5 px-3 text-center text-base font-bold focus:border-zinc-600 focus:outline-none transition-colors"
                                        />
                                    </div>
                                </div>
                                <motion.button
                                    whileTap={{ scale: 0.97 }}
                                    onClick={handleCustomAdd}
                                    className="w-full py-3.5 rounded-xl bg-white text-black font-bold text-sm active:bg-zinc-200 transition-colors"
                                >
                                    Add drink
                                </motion.button>
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
