import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context';
import { ONBOARDING_COPY, DISCLAIMER } from '../constants';
import type { UserProfile } from '../types';

export default function Onboarding() {
    const { setProfile } = useApp();
    const [weight, setWeight] = useState('');
    const [gender, setGender] = useState<'male' | 'female'>('male');

    const canSubmit = Number(weight) > 20 && Number(weight) < 300;

    function handleSubmit() {
        if (!canSubmit) return;
        const profile: UserProfile = {
            weight_kg: Number(weight),
            gender,
            created_at: Date.now(),
        };
        setProfile(profile);
    }

    return (
        <div className="flex flex-col items-center justify-end min-h-[100dvh] bg-[#09090b] px-6 pb-12 pt-20 safe-bottom">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="w-full max-w-sm flex flex-col gap-8"
            >
                {/* Hero */}
                <div className="flex flex-col items-center gap-1.5 mb-4">
                    <span className="text-5xl">{ONBOARDING_COPY.subtitle}</span>
                    <h1 className="text-3xl font-black tracking-tighter text-white mt-2">
                        {ONBOARDING_COPY.title}
                    </h1>
                    <p className="text-zinc-500 text-sm text-center">
                        {ONBOARDING_COPY.tagline}
                    </p>
                </div>

                {/* Weight */}
                <div className="w-full flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.15em] pl-1">
                        {ONBOARDING_COPY.weightLabel}
                    </label>
                    <div className="relative">
                        <input
                            id="weight-input"
                            type="number"
                            inputMode="decimal"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            placeholder="70"
                            autoFocus
                            className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl text-white text-2xl font-bold py-3.5 px-4 text-center focus:border-zinc-500 focus:outline-none transition-colors"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 text-sm font-mono">
                            {ONBOARDING_COPY.weightUnit}
                        </span>
                    </div>
                </div>

                {/* Gender */}
                <div className="w-full flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.15em] pl-1">
                        {ONBOARDING_COPY.genderLabel}
                    </label>
                    <p className="text-[10px] text-zinc-600 pl-1">{ONBOARDING_COPY.genderNote}</p>
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            id="gender-male"
                            onClick={() => setGender('male')}
                            className={`py-3 rounded-xl border text-sm font-semibold transition-all active:scale-[0.97] ${gender === 'male'
                                ? 'border-white bg-white text-black'
                                : 'border-zinc-800 bg-zinc-900/80 text-zinc-400'
                                }`}
                        >
                            ♂ Male
                        </button>
                        <button
                            id="gender-female"
                            onClick={() => setGender('female')}
                            className={`py-3 rounded-xl border text-sm font-semibold transition-all active:scale-[0.97] ${gender === 'female'
                                ? 'border-white bg-white text-black'
                                : 'border-zinc-800 bg-zinc-900/80 text-zinc-400'
                                }`}
                        >
                            ♀ Female
                        </button>
                    </div>
                </div>

                {/* Submit */}
                <motion.button
                    id="onboarding-submit"
                    onClick={handleSubmit}
                    disabled={!canSubmit}
                    whileTap={{ scale: 0.97 }}
                    className={`w-full py-4 rounded-xl text-base font-black tracking-tight transition-all ${canSubmit
                        ? 'bg-white text-black active:bg-zinc-200'
                        : 'bg-zinc-900 text-zinc-700 cursor-not-allowed'
                        }`}
                >
                    {ONBOARDING_COPY.cta}
                </motion.button>

                {/* Disclaimer */}
                <p className="text-[9px] text-zinc-700 text-center leading-relaxed">
                    {DISCLAIMER}
                </p>
            </motion.div>
        </div>
    );
}
