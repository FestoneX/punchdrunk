import { motion, AnimatePresence } from 'framer-motion';

interface FullTakeoverProps {
    visible: boolean;
}

export default function FullTakeover({ visible }: FullTakeoverProps) {
    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 bg-red-700 z-[100] flex flex-col items-center justify-center px-6 text-center safe-bottom"
                >
                    <motion.div
                        animate={{ scale: [1, 1.015, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        className="flex flex-col items-center gap-5"
                    >
                        <span className="text-6xl">💀</span>
                        <h1 className="text-4xl font-black text-white uppercase tracking-tighter leading-tight">
                            Call A Friend.
                            <br />
                            Now.
                        </h1>
                        <p className="text-red-200/80 text-sm font-medium max-w-[240px]">
                            You are at a dangerously high BAC. Stop drinking immediately.
                        </p>
                    </motion.div>

                    <a
                        href="tel:"
                        id="emergency-call"
                        className="w-full max-w-[260px] py-5 bg-white text-red-900 text-xl font-black tracking-wide shadow-2xl mt-10 rounded-xl text-center block active:bg-zinc-200"
                    >
                        📱 OPEN CONTACTS
                    </a>

                    <p className="text-red-300/50 text-[10px] mt-6 max-w-[240px] leading-relaxed">
                        Do not go anywhere alone. If you feel sick, do not lie on your back.
                    </p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
