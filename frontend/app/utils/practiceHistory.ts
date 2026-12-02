export interface PracticeSession {
    id: string;
    shlokaId: string;
    shlokaTitle: string;
    score: number;
    recordedAt: string;
}

const STORAGE_KEY = 'shlokavani_practice_history';
const MAX_SESSIONS = 25;

function safeParse(raw: string | null): PracticeSession[] {
    if (!raw) return [];
    try {
        const parsed = JSON.parse(raw) as PracticeSession[];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export function getPracticeHistory(): PracticeSession[] {
    if (typeof window === 'undefined') return [];
    return safeParse(localStorage.getItem(STORAGE_KEY));
}

export function appendPracticeSession(
    shlokaId: string,
    shlokaTitle: string,
    score: number
): PracticeSession[] {
    if (typeof window === 'undefined') return [];

    const entry: PracticeSession = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        shlokaId,
        shlokaTitle,
        score: Math.round(score),
        recordedAt: new Date().toLocaleString(),
    };

    const next = [entry, ...getPracticeHistory()].slice(0, MAX_SESSIONS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return next;
}

export function getPersonalBest(shlokaId: string): number | null {
    const matches = getPracticeHistory().filter((s) => s.shlokaId === shlokaId);
    if (!matches.length) return null;
    return Math.max(...matches.map((s) => s.score));
}

export function clearPracticeHistory(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY);
}