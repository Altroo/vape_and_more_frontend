// The campaign starts and ends at midnight in Morocco.
export const newYearStartsAt = Date.parse('2026-12-01T00:00:00+01:00');
export const newYearEndsAt = Date.parse('2027-01-01T00:00:00+01:00');

export type NewYearOfferPhase = 'upcoming' | 'active' | 'ended';

export const getNewYearOfferPhase = (now: number): NewYearOfferPhase =>
	now < newYearStartsAt ? 'upcoming' : now < newYearEndsAt ? 'active' : 'ended';

export const getCurrentNewYearOfferPhase = () => getNewYearOfferPhase(Date.now());

export const getNewYearCountdown = (now: number) => {
	const phase = getNewYearOfferPhase(now);
	const deadline = phase === 'upcoming' ? newYearStartsAt : newYearEndsAt;
	const remaining = Math.max(0, Math.ceil((deadline - now) / 1000));
	return {
		phase,
		days: Math.floor(remaining / 86400),
		hours: Math.floor((remaining % 86400) / 3600),
		minutes: Math.floor((remaining % 3600) / 60),
		seconds: remaining % 60,
	};
};
