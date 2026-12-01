'use client';

import { useSyncExternalStore } from 'react';
import type { translations } from '@/data/translations';
import { getCurrentNewYearOfferPhase, getNewYearCountdown, type NewYearOfferPhase } from '@/utils/newYearOffer';
import styles from './newYearCountdown.module.css';

const subscribeToClock = (onChange: () => void) => {
	const interval = window.setInterval(onChange, 1000);
	return () => window.clearInterval(interval);
};

const getClockSnapshot = () => Math.floor(Date.now() / 1000) * 1000;
const getServerClockSnapshot = () => null;
export const useNewYearOfferPhase = (initialPhase: NewYearOfferPhase) =>
	useSyncExternalStore(subscribeToClock, getCurrentNewYearOfferPhase, () => initialPhase);

type CountdownCopy = (typeof translations)['fr']['hero']['countdown'];
const timeUnits = ['hours', 'minutes', 'seconds'] as const;
const activeUnits = ['days', ...timeUnits] as const;

export const NewYearCountdown = ({
	copy,
	phase,
}: {
	copy: CountdownCopy;
	phase: Exclude<NewYearOfferPhase, 'ended'>;
}) => {
	const isUpcoming = phase === 'upcoming';
	const now = useSyncExternalStore(
		subscribeToClock,
		isUpcoming ? getServerClockSnapshot : getClockSnapshot,
		getServerClockSnapshot,
	);
	const countdown = now === null ? null : getNewYearCountdown(now);
	const units = isUpcoming ? timeUnits : activeUnits;

	return (
		<div className={styles.countdown} role="timer" aria-label={copy.title} aria-live="off">
			<p className={styles.title}>{copy.title}</p>
			<p className={styles.message}>{isUpcoming ? copy.startsOn : copy.endsIn}</p>
			<div className={styles.units} dir="ltr">
				{units.map((unit) => (
					<div className={styles.unit} key={unit}>
						<strong>{countdown ? String(countdown[unit]).padStart(2, '0') : '00'}</strong>
						<span dir="auto">{copy[unit]}</span>
					</div>
				))}
			</div>
		</div>
	);
};
