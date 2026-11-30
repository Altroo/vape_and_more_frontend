import assert from 'node:assert/strict';
import test from 'node:test';
import { newYearStartsAt, newYearEndsAt, getNewYearCountdown } from './newYearOffer';

test('The New Year offer runs from December 1 through all of December 31 in Morocco', () => {
	assert.equal(new Date(newYearStartsAt).toISOString(), '2026-11-30T23:00:00.000Z');
	assert.equal(new Date(newYearEndsAt).toISOString(), '2026-12-31T23:00:00.000Z');
	assert.equal(newYearEndsAt - newYearStartsAt, 31 * 24 * 60 * 60 * 1000);
});

test('the countdown holds at zero until the New Year offer begins', () => {
	const upcoming = {
		phase: 'upcoming',
		days: 0,
		hours: 0,
		minutes: 0,
		seconds: 0,
	};
	assert.deepEqual(getNewYearCountdown(newYearStartsAt - 6 * 60 * 60 * 1000), upcoming);
	assert.deepEqual(getNewYearCountdown(newYearStartsAt - 1), upcoming);
	assert.deepEqual(getNewYearCountdown(newYearStartsAt), {
		phase: 'active',
		days: 31,
		hours: 0,
		minutes: 0,
		seconds: 0,
	});
});

test('remaining time uses the shared deadline and crosses day boundaries correctly', () => {
	assert.deepEqual(getNewYearCountdown(newYearStartsAt + 1000), {
		phase: 'active',
		days: 30,
		hours: 23,
		minutes: 59,
		seconds: 59,
	});
	assert.deepEqual(getNewYearCountdown(Date.parse('2026-12-20T12:34:56+01:00')), {
		phase: 'active',
		days: 11,
		hours: 11,
		minutes: 25,
		seconds: 4,
	});
	assert.deepEqual(getNewYearCountdown(Date.parse('2026-12-31T00:00:00+01:00')), {
		phase: 'active',
		days: 1,
		hours: 0,
		minutes: 0,
		seconds: 0,
	});
});

test('the final partial second remains visible and expiry never resets the campaign', () => {
	assert.deepEqual(getNewYearCountdown(newYearEndsAt - 1), {
		phase: 'active',
		days: 0,
		hours: 0,
		minutes: 0,
		seconds: 1,
	});
	for (const now of [newYearEndsAt, newYearEndsAt + 1000, newYearEndsAt + 86400000]) {
		assert.deepEqual(getNewYearCountdown(now), {
			phase: 'ended',
			days: 0,
			hours: 0,
			minutes: 0,
			seconds: 0,
		});
	}
});
