import type { Drink, UserProfile, BACTier } from './types';
import { BAC_TIERS, CLEARANCE_RATE, LEGAL_LIMIT } from './constants';

/**
 * Calculate alcohol grams for a single drink.
 * alcohol_grams = volume_ml × (ABV / 100) × 0.789
 */
export function alcoholGrams(drink: Drink): number {
    return drink.volume_ml * (drink.abv / 100) * 0.789;
}

/**
 * Widmark body water constant.
 * r = 0.68 (male) / 0.55 (female)
 */
function widmarkR(gender: 'male' | 'female'): number {
    return gender === 'male' ? 0.68 : 0.55;
}

/**
 * Calculate current BAC from an array of drinks + user profile.
 * Each drink contributes BAC that decays over time since consumption.
 * BAC = Σ [(alcohol_grams / (weight_kg × r)) × 100] - (hours_since_drink × clearance_rate)
 * Clamped to >= 0
 */
export function calculateBAC(drinks: Drink[], profile: UserProfile): number {
    if (!drinks.length || !profile) return 0;

    const now = Date.now();
    const r = widmarkR(profile.gender);
    let totalBAC = 0;

    for (const drink of drinks) {
        const grams = alcoholGrams(drink);
        const drinkBAC = grams / (profile.weight_kg * r * 10);
        const hoursSince = (now - drink.timestamp) / (1000 * 60 * 60);
        const decayed = drinkBAC - hoursSince * CLEARANCE_RATE;
        if (decayed > 0) {
            totalBAC += decayed;
        }
    }

    return Math.max(0, Math.round(totalBAC * 1000) / 1000);
}

/**
 * Minutes until BAC reaches 0.
 */
export function getMinutesUntilSober(bac: number): number {
    if (bac <= 0) return 0;
    return Math.ceil((bac / CLEARANCE_RATE) * 60);
}

/**
 * Minutes until BAC drops below legal limit.
 */
export function getMinutesUntilLegal(bac: number): number {
    if (bac <= LEGAL_LIMIT) return 0;
    const diff = bac - LEGAL_LIMIT;
    return Math.ceil((diff / CLEARANCE_RATE) * 60);
}

/**
 * Get the current BAC tier.
 */
export function getCurrentTier(bac: number): BACTier {
    for (const tier of BAC_TIERS) {
        if (bac >= tier.min && bac < tier.max) return tier;
    }
    return BAC_TIERS[BAC_TIERS.length - 1];
}

/**
 * Format BAC to 2 decimal places.
 */
export function formatBAC(bac: number): string {
    return bac.toFixed(2);
}

/**
 * Format minutes to "Xh Xm" string.
 */
export function formatCountdown(minutes: number): string {
    if (minutes <= 0) return 'Sober';
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (h === 0) return `${m}m`;
    return `${h}h ${m}m`;
}

/**
 * Generate a unique ID.
 */
export function uid(): string {
    return Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
}
