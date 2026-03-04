import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context';
import { BAR_FIGHT_ROASTS, BAR_FIGHT_DURATION_MS } from '../constants';
import { uid } from '../bac';

interface BarFightProps {
    visible: boolean;
    onClose: () => void;
}

interface Target {
    id: string;
    x: number;
    y: number;
    size: number;
    spawnTime: number;
}

type GamePhase = 'ready' | 'playing' | 'results';

export default function BarFight({ visible, onClose }: BarFightProps) {
    const { state, setHighScore, addRound } = useApp();
    const bac = state.currentBAC;
    const soberHigh = state.soberHighScore;

    const [phase, setPhase] = useState<GamePhase>('ready');
    const [targets, setTargets] = useState<Target[]>([]);
    const [hits, setHits] = useState(0);
    const [misses, setMisses] = useState(0);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(BAR_FIGHT_DURATION_MS);
    const [reactionTimes, setReactionTimes] = useState<number[]>([]);

    const arenaRef = useRef<HTMLDivElement>(null);
    const spawnTimerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
    const gameTimerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
    const startTimeRef = useRef(0);

    // BAC-adjusted difficulty
    const baseSpawnInterval = 1200;
    const spawnInterval = Math.max(400, baseSpawnInterval - bac * 3000);
    const baseSize = 72;
    const targetSize = Math.max(32, baseSize - bac * 200);
    const inputDelay = Math.min(300, bac * 1500);

    const cleanup = useCallback(() => {
        if (spawnTimerRef.current) clearInterval(spawnTimerRef.current);
        if (gameTimerRef.current) clearInterval(gameTimerRef.current);
    }, []);

    const spawnTarget = useCallback(() => {
        const margin = 20;
        const t: Target = {
            id: uid(),
            x: margin + Math.random() * (100 - margin * 2),
            y: margin + Math.random() * (100 - margin * 2),
            size: targetSize + (Math.random() - 0.5) * 16,
            spawnTime: Date.now(),
        };
        setTargets((prev) => {
            // Remove old targets (>2s) and add new
            const now = Date.now();
            const filtered = prev.filter((p) => now - p.spawnTime < 2000);
            return [...filtered, t];
        });
    }, [targetSize]);

    function startGame() {
        setPhase('playing');
        setHits(0);
        setMisses(0);
        setScore(0);
        setTargets([]);
        setReactionTimes([]);
        setTimeLeft(BAR_FIGHT_DURATION_MS);
        startTimeRef.current = Date.now();

        // Spawn targets
        spawnTimerRef.current = setInterval(() => {
            spawnTarget();
        }, spawnInterval);

        // Game clock
        gameTimerRef.current = setInterval(() => {
            const elapsed = Date.now() - startTimeRef.current;
            const remaining = BAR_FIGHT_DURATION_MS - elapsed;
            if (remaining <= 0) {
                setTimeLeft(0);
                cleanup();
                setPhase('results');
            } else {
                setTimeLeft(remaining);
            }
        }, 50);
    }

    function handleTargetHit(target: Target) {
        // Simulate input delay based on BAC
        setTimeout(() => {
            const reaction = Date.now() - target.spawnTime;
            setReactionTimes((prev) => [...prev, reaction]);
            setHits((h) => h + 1);
            setScore((s) => s + Math.max(1, Math.round(10 * (1000 / Math.max(reaction, 100)))));
            setTargets((prev) => prev.filter((t) => t.id !== target.id));
        }, inputDelay);
    }

    function handleMiss() {
        setMisses((m) => m + 1);
        setScore((s) => Math.max(0, s - 5));
    }

    // Finalize results
    useEffect(() => {
        if (phase === 'results') {
            const avgReaction =
                reactionTimes.length > 0
                    ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length)
                    : 0;

            // Update sober high score
            if (bac < 0.01 && score > soberHigh) {
                setHighScore(score);
            }

            addRound({
                timestamp: Date.now(),
                bac_at_time: bac,
                hits,
                misses,
                avg_reaction_ms: avgReaction,
                score,
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [phase]);

    useEffect(() => {
        return cleanup;
    }, [cleanup]);

    // Reset on open
    useEffect(() => {
        if (visible) {
            setPhase('ready');
            setTargets([]);
            cleanup();
        }
    }, [visible, cleanup]);

    const avgReaction =
        reactionTimes.length > 0
            ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length)
            : 0;

    const roast = BAR_FIGHT_ROASTS.find((r) => bac >= r.min && bac < r.max)?.line || BAR_FIGHT_ROASTS[BAR_FIGHT_ROASTS.length - 1].line;

    const reflexLoss = soberHigh > 0 ? Math.round(((soberHigh - score) / soberHigh) * 100) : 0;

    if (!visible) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-50 flex flex-col"
        >
            {/* Header */}
            <div className="flex items-center justify-between p-4">
                <button
                    onClick={() => { cleanup(); onClose(); }}
                    className="text-zinc-500 hover:text-white transition-colors text-sm font-mono"
                >
                    ← BACK
                </button>
                {phase === 'playing' && (
                    <div className="text-white font-mono text-lg font-bold tabular-nums">
                        {(timeLeft / 1000).toFixed(1)}s
                    </div>
                )}
                {phase === 'playing' && (
                    <div className="text-zinc-500 font-mono text-sm">
                        Score: <span className="text-white font-bold">{score}</span>
                    </div>
                )}
            </div>

            {/* Ready Screen */}
            {phase === 'ready' && (
                <div className="flex-1 flex flex-col items-center justify-center gap-6 px-6">
                    <span className="text-7xl">🥊</span>
                    <h2 className="text-3xl font-black text-white tracking-tight">Bar Fight</h2>
                    <p className="text-zinc-500 text-center text-sm max-w-xs">
                        Tap the targets as fast as you can. 10 seconds. Your BAC affects your
                        reflexes. Prove you've still got hands.
                    </p>
                    {soberHigh > 0 && (
                        <p className="text-zinc-600 text-xs font-mono">
                            Sober high score: {soberHigh}
                        </p>
                    )}
                    <motion.button
                        id="start-fight"
                        whileTap={{ scale: 0.9 }}
                        onClick={startGame}
                        className="py-5 px-12 rounded-2xl bg-white text-black text-xl font-black shadow-xl mt-4"
                    >
                        FIGHT! 🥊
                    </motion.button>
                </div>
            )}

            {/* Game Arena */}
            {phase === 'playing' && (
                <div
                    ref={arenaRef}
                    className="flex-1 relative overflow-hidden mx-4 mb-4 rounded-2xl border border-zinc-800"
                    onClick={handleMiss}
                >
                    <AnimatePresence>
                        {targets.map((target) => (
                            <motion.button
                                key={target.id}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                transition={{ duration: 0.15 }}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleTargetHit(target);
                                }}
                                style={{
                                    position: 'absolute',
                                    left: `${target.x}%`,
                                    top: `${target.y}%`,
                                    width: target.size,
                                    height: target.size,
                                    transform: 'translate(-50%, -50%)',
                                }}
                                className="rounded-full bg-red-500 hover:bg-red-400 active:scale-75 active:bg-white transition-transform shadow-lg shadow-red-500/30 cursor-pointer"
                            />
                        ))}
                    </AnimatePresence>
                </div>
            )}

            {/* Results */}
            {phase === 'results' && (
                <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6">
                    <span className="text-5xl mb-2">
                        {bac < 0.04 ? '🏆' : bac < 0.08 ? '🥊' : bac < 0.15 ? '🤕' : '💀'}
                    </span>

                    <h2 className="text-5xl font-black text-white tabular-nums">{score}</h2>
                    <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest">points</p>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-2xl font-black text-center text-white mt-4 leading-tight px-4"
                    >
                        "{roast}"
                    </motion.p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 mt-6 w-full max-w-xs">
                        <div className="text-center">
                            <p className="text-white text-2xl font-bold">{hits}</p>
                            <p className="text-zinc-600 text-xs font-mono">HITS</p>
                        </div>
                        <div className="text-center">
                            <p className="text-white text-2xl font-bold">{misses}</p>
                            <p className="text-zinc-600 text-xs font-mono">MISSES</p>
                        </div>
                        <div className="text-center">
                            <p className="text-white text-2xl font-bold">{avgReaction}ms</p>
                            <p className="text-zinc-600 text-xs font-mono">AVG RT</p>
                        </div>
                    </div>

                    {/* Sober comparison */}
                    {soberHigh > 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="mt-4 p-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 text-center w-full max-w-xs"
                        >
                            <p className="text-zinc-400 text-sm">
                                Sober You: <span className="text-white font-bold">{soberHigh}</span> pts
                            </p>
                            <p className="text-zinc-400 text-sm">
                                Drunk You: <span className="text-white font-bold">{score}</span> pts
                            </p>
                            {reflexLoss > 0 && (
                                <p className="text-red-400 text-sm font-bold mt-2">
                                    You lost {reflexLoss}% of your reflexes
                                </p>
                            )}
                        </motion.div>
                    )}

                    <div className="flex gap-3 mt-6 w-full max-w-xs">
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={startGame}
                            className="flex-1 py-4 rounded-2xl bg-white text-black font-bold"
                        >
                            Again 🥊
                        </motion.button>
                        <button
                            onClick={() => { cleanup(); onClose(); }}
                            className="py-4 px-6 rounded-2xl bg-zinc-800 text-zinc-400 font-semibold"
                        >
                            Done
                        </button>
                    </div>
                </div>
            )}
        </motion.div>
    );
}
