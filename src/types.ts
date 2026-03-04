export interface UserProfile {
    weight_kg: number;
    gender: 'male' | 'female';
    created_at: number;
}

export interface Drink {
    id: string;
    name?: string;
    type: 'beer' | 'wine' | 'spirit' | 'custom';
    abv: number;
    volume_ml: number;
    timestamp: number;
}

export interface Session {
    start_time: number;
    drinks: Drink[];
}

export interface BACTier {
    min: number;
    max: number;
    label: string;
    emoji: string;
    color: string;
    bgColor: string;
    tone: 'comedy' | 'warning' | 'serious' | 'panic';
}

export interface DrinkPreset {
    type: 'beer' | 'wine' | 'spirit';
    label: string;
    strengths: {
        label: string;
        abv: number;
        volume_ml: number;
    }[];
}

export interface BarFightRound {
    timestamp: number;
    bac_at_time: number;
    hits: number;
    misses: number;
    avg_reaction_ms: number;
    score: number;
}

export interface GameTarget {
    id: string;
    x: number;
    y: number;
    size: number;
    spawnTime: number;
    hit: boolean;
}

export type AppScreen = 'onboarding' | 'main';

export interface AppState {
    profile: UserProfile | null;
    session: Session;
    currentBAC: number;
    soberHighScore: number;
    barFightRounds: BarFightRound[];
}

export type AppAction =
    | { type: 'SET_PROFILE'; payload: UserProfile }
    | { type: 'ADD_DRINK'; payload: Drink }
    | { type: 'REMOVE_DRINK'; payload: string }
    | { type: 'UPDATE_BAC'; payload: number }
    | { type: 'SET_HIGH_SCORE'; payload: number }
    | { type: 'ADD_ROUND'; payload: BarFightRound }
    | { type: 'RESET_SESSION' };
