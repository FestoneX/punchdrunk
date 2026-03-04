import React, { createContext, useContext, useReducer, useEffect, useCallback, useRef } from 'react';
import type { AppState, AppAction, UserProfile, Drink, BarFightRound } from './types';
import { calculateBAC } from './bac';
import { RECALC_INTERVAL_MS } from './constants';

const STORAGE_KEYS = {
    profile: 'pd_profile',
    session: 'pd_session',
    highScore: 'pd_high_score',
};

function loadFromStorage<T>(key: string, fallback: T): T {
    try {
        const raw = localStorage.getItem(key);
        if (raw) return JSON.parse(raw);
    } catch { /* ignore */ }
    return fallback;
}

function saveToStorage(key: string, value: unknown) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch { /* ignore */ }
}

const initialState: AppState = {
    profile: loadFromStorage<UserProfile | null>(STORAGE_KEYS.profile, null),
    session: loadFromStorage(STORAGE_KEYS.session, { start_time: Date.now(), drinks: [] }),
    currentBAC: 0,
    soberHighScore: loadFromStorage(STORAGE_KEYS.highScore, 0),
    barFightRounds: [],
};

function appReducer(state: AppState, action: AppAction): AppState {
    switch (action.type) {
        case 'SET_PROFILE': {
            saveToStorage(STORAGE_KEYS.profile, action.payload);
            return { ...state, profile: action.payload };
        }
        case 'ADD_DRINK': {
            const drinks = [...state.session.drinks, action.payload];
            const session = { ...state.session, drinks };
            saveToStorage(STORAGE_KEYS.session, session);
            return { ...state, session };
        }
        case 'REMOVE_DRINK': {
            const drinks = state.session.drinks.filter((d) => d.id !== action.payload);
            const session = { ...state.session, drinks };
            saveToStorage(STORAGE_KEYS.session, session);
            return { ...state, session };
        }
        case 'UPDATE_BAC':
            return { ...state, currentBAC: action.payload };
        case 'SET_HIGH_SCORE': {
            saveToStorage(STORAGE_KEYS.highScore, action.payload);
            return { ...state, soberHighScore: action.payload };
        }
        case 'ADD_ROUND':
            return { ...state, barFightRounds: [...state.barFightRounds, action.payload] };
        case 'RESET_SESSION': {
            const session = { start_time: Date.now(), drinks: [] };
            saveToStorage(STORAGE_KEYS.session, session);
            return { ...state, session, currentBAC: 0, barFightRounds: [] };
        }
        default:
            return state;
    }
}

interface AppContextValue {
    state: AppState;
    dispatch: React.Dispatch<AppAction>;
    setProfile: (p: UserProfile) => void;
    addDrink: (d: Drink) => void;
    removeDrink: (id: string) => void;
    setHighScore: (s: number) => void;
    addRound: (r: BarFightRound) => void;
    resetSession: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(appReducer, initialState);
    const stateRef = useRef(state);
    stateRef.current = state;

    // Recalculate BAC every 60s and on drink changes
    const recalcBAC = useCallback(() => {
        const s = stateRef.current;
        if (s.profile && s.session.drinks.length > 0) {
            const bac = calculateBAC(s.session.drinks, s.profile);
            dispatch({ type: 'UPDATE_BAC', payload: bac });
        } else {
            dispatch({ type: 'UPDATE_BAC', payload: 0 });
        }
    }, []);

    useEffect(() => {
        recalcBAC();
        const id = setInterval(recalcBAC, RECALC_INTERVAL_MS);
        return () => clearInterval(id);
    }, [recalcBAC]);

    // Recalc whenever drinks change
    useEffect(() => {
        recalcBAC();
    }, [state.session.drinks.length, recalcBAC]);

    const setProfile = useCallback((p: UserProfile) => dispatch({ type: 'SET_PROFILE', payload: p }), []);
    const addDrink = useCallback((d: Drink) => dispatch({ type: 'ADD_DRINK', payload: d }), []);
    const removeDrink = useCallback((id: string) => dispatch({ type: 'REMOVE_DRINK', payload: id }), []);
    const setHighScore = useCallback((s: number) => dispatch({ type: 'SET_HIGH_SCORE', payload: s }), []);
    const addRound = useCallback((r: BarFightRound) => dispatch({ type: 'ADD_ROUND', payload: r }), []);
    const resetSession = useCallback(() => dispatch({ type: 'RESET_SESSION' }), []);

    return (
        <AppContext.Provider value={{ state, dispatch, setProfile, addDrink, removeDrink, setHighScore, addRound, resetSession }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useApp must be used within AppProvider');
    return ctx;
}
