import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRO_TIPS } from '../constants';
import { useApp } from '../context';

interface ProTipsProps {
    visible: boolean;
    onClose: () => void;
}

export default function ProTips({ visible, onClose }: ProTipsProps) {
    const { state } = useApp();
    const bac = state.currentBAC;

    const tierTips = useMemo(() => {
        const tier = PRO_TIPS.find((t) => bac >= t.min && bac < t.max);
        return tier?.tips || PRO_TIPS[0].tips;
    }, [bac]);

    const [index, setIndex] = useState(0);
    const currentTip = tierTips[index % tierTips.length];

    function nextTip() {
        setIndex((i) => (i + 1) % tierTips.length);
    }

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
                        <div className="w-8 h-[3px] bg-zinc-700 rounded-full mx-auto mb-5" />

                        <h3 className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.15em] mb-4">
                            💡 Pro Tip
                        </h3>

                        <motion.p
                            key={currentTip}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`text-base font-semibold leading-relaxed mb-6 ${bac >= 0.12 ? 'text-red-400' : bac >= 0.08 ? 'text-orange-400' : 'text-white'
                                }`}
                        >
                            {currentTip}
                        </motion.p>

                        <div className="flex gap-2">
                            <button
                                id="tip-next"
                                onClick={nextTip}
                                className="flex-1 py-3 rounded-xl border border-zinc-800/60 text-white text-sm font-medium active:bg-zinc-800 transition-colors"
                            >
                                Next tip →
                            </button>
                            <button
                                id="tip-close"
                                onClick={onClose}
                                className="py-3 px-5 rounded-xl bg-zinc-800/60 text-zinc-400 text-sm font-medium active:text-white transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
