import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context';
import { getCurrentTier, formatBAC, formatCountdown, getMinutesUntilSober, getMinutesUntilLegal } from '../bac';
import { LEGAL_LIMIT } from '../constants';
import AddDrink from './AddDrink';
import DrinkLog from './DrinkLog';
import ProTips from './ProTips';
import BarFight from './BarFight';
import FullTakeover from './FullTakeover';
import Disclaimer from './Disclaimer';

export default function MainScreen() {
    const { state, resetSession } = useApp();
    const bac = state.currentBAC;
    const tier = useMemo(() => getCurrentTier(bac), [bac]);

    const [showAddDrink, setShowAddDrink] = useState(false);
    const [showTips, setShowTips] = useState(false);
    const [showFight, setShowFight] = useState(false);

    const minutesSober = getMinutesUntilSober(bac);
    const minutesLegal = getMinutesUntilLegal(bac);

    const fillPercent = Math.min(100, (bac / 0.30) * 100);
    const glowSize = Math.min(40, bac * 160);
    const showTakeover = bac >= 0.20;

    return (
        <>
            <FullTakeover visible={showTakeover} />

            <div className="relative flex flex-col min-h-[100dvh] bg-[#09090b] safe-bottom">
                {/* Top bar */}
                <div className="flex items-center justify-between px-5 pt-4 pb-2">
                    <h1 className="text-base font-black tracking-tight text-white">
                        PunchDrunk <span className="opacity-40">🥊</span>
                    </h1>
                    {state.session.drinks.length > 0 && (
                        <button
                            onClick={resetSession}
                            className="text-[10px] font-mono text-zinc-600 hover:text-zinc-300 transition-colors uppercase tracking-[0.15em] active:scale-95"
                        >
                            Reset
                        </button>
                    )}
                </div>

                {/* Punch Meter */}
                <div className="flex-shrink-0 flex items-center justify-center py-6 px-4">
                    <div className="relative w-44 h-44 flex items-center justify-center">
                        {/* Outer ring */}
                        <div
                            className="absolute inset-0 rounded-full border-[3px] transition-colors duration-700"
                            style={{
                                borderColor: bac > 0 ? tier.color : '#27272a',
                                boxShadow: bac > 0 ? `0 0 ${glowSize}px ${tier.color}30` : 'none',
                            }}
                        />

                        {/* Fill */}
                        <div className="absolute inset-[6px] rounded-full overflow-hidden">
                            <motion.div
                                className="absolute bottom-0 left-0 right-0"
                                animate={{
                                    height: `${fillPercent}%`,
                                    backgroundColor: tier.color,
                                }}
                                transition={{ duration: 0.8, ease: 'easeInOut' }}
                                style={{ opacity: 0.12 }}
                            />
                        </div>

                        {/* BAC number */}
                        <motion.span
                            key={formatBAC(bac)}
                            initial={{ scale: 1.08 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="relative z-10 text-[3.25rem] font-black tabular-nums tracking-tighter leading-none"
                            style={{ color: bac > 0 ? tier.color : '#52525b' }}
                        >
                            {formatBAC(bac)}
                        </motion.span>
                    </div>
                </div>

                {/* Status */}
                <div className="text-center px-5 -mt-1">
                    <motion.p
                        key={tier.label}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="text-lg font-bold tracking-tight"
                        style={{ color: tier.color }}
                    >
                        {tier.emoji} {tier.label}
                    </motion.p>

                    {bac > 0 && (
                        <div className="mt-1.5 space-y-0.5">
                            <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.15em]">
                                Sober in: {formatCountdown(minutesSober)}
                            </p>
                            {bac > LEGAL_LIMIT && (
                                <p className="text-[10px] font-mono text-red-400/60 uppercase tracking-[0.15em]">
                                    Legal to drive in: {formatCountdown(minutesLegal)}
                                </p>
                            )}
                        </div>
                    )}
                </div>

                {/* Legal warning */}
                {bac >= 0.08 && bac < 0.20 && (
                    <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mx-5 mt-4 px-3 py-2.5 rounded-xl bg-red-500/8 border border-red-500/15"
                    >
                        <p className="text-red-400/80 text-xs font-medium text-center">
                            🚫 Over the legal driving limit
                        </p>
                    </motion.div>
                )}

                {/* Scrollable content area */}
                <div className="flex-1 overflow-y-auto pb-24">
                    <DrinkLog />
                    <Disclaimer />
                </div>

                {/* FABs */}
                <div className="fixed bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-40 safe-bottom">
                    <motion.button
                        id="open-tips"
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setShowTips(true)}
                        className="w-11 h-11 rounded-full bg-zinc-900/90 border border-zinc-800/60 text-base flex items-center justify-center backdrop-blur-sm active:bg-zinc-800"
                    >
                        💡
                    </motion.button>

                    <motion.button
                        id="open-add-drink"
                        whileTap={{ scale: 0.92 }}
                        onClick={() => setShowAddDrink(true)}
                        className="w-14 h-14 rounded-full bg-white text-black text-2xl font-light shadow-lg shadow-white/5 flex items-center justify-center active:bg-zinc-200"
                    >
                        +
                    </motion.button>

                    <motion.button
                        id="open-bar-fight"
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setShowFight(true)}
                        className="w-11 h-11 rounded-full bg-zinc-900/90 border border-zinc-800/60 text-base flex items-center justify-center backdrop-blur-sm active:bg-zinc-800"
                    >
                        🥊
                    </motion.button>
                </div>
            </div>

            {/* Overlays */}
            <AddDrink visible={showAddDrink} onClose={() => setShowAddDrink(false)} />
            <ProTips visible={showTips} onClose={() => setShowTips(false)} />
            {showFight && <BarFight visible={showFight} onClose={() => setShowFight(false)} />}
        </>
    );
}
