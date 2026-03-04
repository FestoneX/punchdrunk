import type { BACTier, DrinkPreset } from './types';

export const BAC_TIERS: BACTier[] = [
    { min: 0, max: 0.01, label: 'Stone cold sober', emoji: '🧊', color: '#a1a1aa', bgColor: 'transparent', tone: 'comedy' },
    { min: 0.01, max: 0.04, label: 'Feeling social', emoji: '🟢', color: '#34d399', bgColor: '#34d39920', tone: 'comedy' },
    { min: 0.04, max: 0.06, label: 'Talking to strangers', emoji: '🟡', color: '#facc15', bgColor: '#facc1520', tone: 'comedy' },
    { min: 0.06, max: 0.08, label: 'Texting your ex', emoji: '🟠', color: '#f97316', bgColor: '#f9731620', tone: 'warning' },
    { min: 0.08, max: 0.15, label: 'YOU CANNOT DRIVE.', emoji: '🔴', color: '#ef4444', bgColor: '#ef444420', tone: 'serious' },
    { min: 0.15, max: 0.20, label: 'Call someone.', emoji: '⚫', color: '#a1a1aa', bgColor: '#27272a', tone: 'serious' },
    { min: 0.20, max: 9.99, label: 'Call a friend. Now.', emoji: '💀', color: '#fef2f2', bgColor: '#b91c1c', tone: 'panic' },
];

export const DRINK_PRESETS: DrinkPreset[] = [
    {
        type: 'beer',
        label: '🍺 Beer',
        strengths: [
            { label: 'Light', abv: 3.5, volume_ml: 330 },
            { label: 'Regular', abv: 5, volume_ml: 330 },
            { label: 'Strong', abv: 7.5, volume_ml: 330 },
        ],
    },
    {
        type: 'wine',
        label: '🍷 Wine',
        strengths: [
            { label: 'Light', abv: 10, volume_ml: 150 },
            { label: 'Regular', abv: 13, volume_ml: 150 },
            { label: 'Strong', abv: 15, volume_ml: 150 },
        ],
    },
    {
        type: 'spirit',
        label: '🥃 Spirit',
        strengths: [
            { label: 'Light', abv: 30, volume_ml: 30 },
            { label: 'Regular', abv: 40, volume_ml: 45 },
            { label: 'Strong', abv: 45, volume_ml: 60 },
        ],
    },
];

export const BAR_FIGHT_ROASTS: { min: number; max: number; line: string }[] = [
    { min: 0, max: 0.03, line: 'Iron fists. Designated driver energy.' },
    { min: 0.03, max: 0.06, line: 'Still got hands. Barely.' },
    { min: 0.06, max: 0.08, line: "You're fighting in flip-flops." },
    { min: 0.08, max: 0.12, line: 'You just punched the jukebox.' },
    { min: 0.12, max: 0.15, line: "You couldn't fight a revolving door." },
    { min: 0.15, max: 0.20, line: 'The floor is winning.' },
    { min: 0.20, max: 9.99, line: 'You swung at your own reflection and lost.' },
];

export const PRO_TIPS: { min: number; max: number; tips: string[] }[] = [
    {
        min: 0, max: 0.04,
        tips: [
            'Eat something fatty — fats slow alcohol absorption.',
            'One glass of water per drink. Future you will be grateful.',
            'Pace yourself — your liver processes ~1 drink per hour.',
        ],
    },
    {
        min: 0.04, max: 0.06,
        tips: [
            'Snack time. Carbs + protein = slower absorption.',
            'Switch to water for the next round. Nobody will notice.',
            "You're still in control. Great time to eat something.",
        ],
    },
    {
        min: 0.06, max: 0.08,
        tips: [
            'Stop drinking on an empty stomach. Seriously, eat.',
            'Alternate: one drink, one water. Non-negotiable.',
            'Your body is about 1 hour behind what you just drank. Slow down.',
        ],
    },
    {
        min: 0.08, max: 0.12,
        tips: [
            "You're past the legal limit. Water. Now.",
            "Eat bread, rice, anything starchy. It won't sober you up but it helps.",
            'No more shots. Switch to something light or stop.',
        ],
    },
    {
        min: 0.12, max: 0.20,
        tips: [
            'Stop drinking. Drink water. Eat food. Sit down.',
            'Your body needs hours to clear this. No shortcuts.',
            'Tell a friend how you\'re feeling. Not a text — a real person near you.',
        ],
    },
    {
        min: 0.20, max: 9.99,
        tips: [
            'Stop. Water. Food. Sit. Tell someone where you are.',
            'Do not go anywhere alone.',
            'If you feel sick, do not lie on your back.',
        ],
    },
];

export const DISCLAIMER =
    'This app is entertainment only. BAC estimates are not medically or legally accurate. Do not make driving or health decisions based on this app. We are not doctors, lawyers, or responsible adults. Drink responsibly or don\'t drink at all.';

export const ONBOARDING_COPY = {
    title: 'PunchDrunk',
    subtitle: '🥊',
    tagline: 'Track your BAC. Get roasted. Maybe stop.',
    weightLabel: 'How much do you weigh?',
    weightUnit: 'kg',
    genderLabel: 'Biological sex',
    genderNote: '(affects alcohol metabolism rate)',
    cta: "Let's go",
};

export const EMPTY_STATE = {
    emoji: '🧊',
    bac: '0.00',
    label: 'The night is young. Or over.',
};

export const CLEARANCE_RATE = 0.015; // BAC per hour
export const LEGAL_LIMIT = 0.08;
export const RECALC_INTERVAL_MS = 60000; // 60 seconds
export const BAR_FIGHT_DURATION_MS = 10000; // 10 seconds
