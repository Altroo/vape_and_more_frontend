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

export const NewYearCountdown = ({ copy }: { copy: CountdownCopy }) => {
	const now = useSyncExternalStore(subscribeToClock, getClockSnapshot, getServerClockSnapshot);
	if (now === null) return null;
	const countdown = getNewYearCountdown(now);
	if (countdown.phase === 'ended') return null;
	const message = countdown.phase === 'upcoming' ? copy.startsOn : copy.endsIn;

	return (
		<div className={styles.countdown} role="timer" aria-label={copy.title} aria-live="off">
			<p className={styles.title}>{copy.title}</p>
			<p className={styles.message}>{message}</p>
			<div className={styles.units} dir="ltr">
				{(['days', 'hours', 'minutes', 'seconds'] as const).map((unit) => (
					<div className={styles.unit} key={unit}>
						<strong>{String(countdown[unit]).padStart(2, '0')}</strong>
						<span dir="auto">{copy[unit]}</span>
					</div>
				))}
			</div>
		</div>
	);
};
