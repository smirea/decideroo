import createLocalStorage from './createLocalStorage.ts';

export type StoredSoundChoice = {
	choice: 'yes' | 'no';
	at: number;
};

type StoredSoundToggle = {
	on: boolean;
	at: number;
};

type DecidarooLocalStorage = {
	'last-theme-song'?: string;
	'sound-choice'?: StoredSoundChoice;
	'sound-on'?: StoredSoundToggle;
	'player-name'?: string;
};

const searchParams = new URLSearchParams(location.search);

export const DEBUG_ID = searchParams.get('DEBUG_ID') || searchParams.get('debug_id') || null;

export const { LS, useLocalStorage } = createLocalStorage<DecidarooLocalStorage>({
	namespace: 'decideroo' + (DEBUG_ID ? '-DEBUG_ID=' + DEBUG_ID : ''),
});

export function clamp(value: number, min: number, max: number) {
	return Math.max(min, Math.min(max, value));
}

export function randomItem<T>(items: readonly T[]) {
	return items[Math.floor(Math.random() * items.length)] ?? items[0];
}

export function shuffle<T>(items: readonly T[]) {
	const next = [...items];
	for (let index = next.length - 1; index > 0; index--) {
		const swapIndex = Math.floor(Math.random() * (index + 1));
		const item = next[index];
		next[index] = next[swapIndex] as T;
		next[swapIndex] = item as T;
	}
	return next;
}
