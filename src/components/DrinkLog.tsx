import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context';

const DRINK_ICONS: Record<string, string> = {
    beer: '🍺',
    wine: '🍷',
    spirit: '🥃',
    custom: '🍹',
};

export default function DrinkLog() {
    const { state, removeDrink } = useApp();
    const drinks = [...state.session.drinks].reverse();
    const sessionStart = state.session.start_time;
    const durationMin = Math.floor((Date.now() - sessionStart) / 60000);
    const durationH = Math.floor(durationMin / 60);
    const durationM = durationMin % 60;

    if (drinks.length === 0) {
        return (
            <div className="w-full px-5 mt-6">
                <div className="flex flex-col items-center justify-center py-10 text-center opacity-40">
                    <div className="text-3xl mb-2">🧊</div>
                    <p className="text-xs text-zinc-500">The night is young. Or over.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full px-5 mt-5">
            {/* Header */}
            <div className="flex items-center justify-between mb-2.5 px-0.5">
                <h3 className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.15em]">
                    Tonight's Log
                </h3>
                <span className="text-[10px] font-mono text-zinc-700">
                    {drinks.length} drink{drinks.length !== 1 ? 's' : ''} · {durationH > 0 ? `${durationH}h ` : ''}{durationM}m
                </span>
            </div>

            {/* Entries */}
            <div className="flex flex-col gap-1.5">
                <AnimatePresence>
                    {drinks.map((drink) => {
                        const time = new Date(drink.timestamp);
                        const timeStr = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                        return (
                            <motion.div
                                key={drink.id}
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 12, height: 0 }}
                                transition={{ duration: 0.2 }}
                                className="flex items-center justify-between py-2.5 px-3 bg-zinc-900/40 rounded-lg border border-zinc-800/30 group"
                            >
                                <div className="flex items-center gap-2.5">
                                    <span className="text-base">{DRINK_ICONS[drink.type] || '🍹'}</span>
                                    <div>
                                        <p className="text-white font-medium text-xs leading-tight">
                                            {drink.name || drink.type.charAt(0).toUpperCase() + drink.type.slice(1)}
                                        </p>
                                        <p className="text-zinc-600 text-[10px]">
                                            {drink.volume_ml}ml · {drink.abv}%
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-mono text-zinc-700">{timeStr}</span>
                                    <button
                                        onClick={() => removeDrink(drink.id)}
                                        className="text-zinc-800 hover:text-red-400 active:text-red-400 transition-colors text-xs w-5 h-5 flex items-center justify-center"
                                        title="Remove"
                                    >
                                        ✕
                                    </button>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
        </div>
    );
}
