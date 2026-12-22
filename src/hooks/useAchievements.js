import { useReducer, useCallback } from 'react';
import { menuItems } from '../data/menuItems';
import { ACHIEVEMENTS } from '../data/achievements';

/** Weathers that count for "Forecaster" (Live doesn't). */
const WEATHERS = ['clear', 'cloudy', 'covered', 'rainy', 'snowy', 'storm', 'fog'];

/** Ids of the achievements that count towards the secret one. */
const REGULAR = ACHIEVEMENTS.filter((a) => !a.secret).map((a) => a.id);

/** Nothing unlocked yet. queue: achievements waiting to be shown as a notification. */
const START = { unlocked: [], queue: [], opened: [], weathers: [] };

/**
 * Adds a value to a list, unless it's already there.
 * @param {string[]} list - The list.
 * @param {string} value - The value to add.
 * @returns {string[]} The same list, or a new one with the value.
 */
function addOnce(list, value) {
  return list.includes(value) ? list : [...list, value];
}

/**
 * Unlocks an achievement and queues its notification, if it wasn't unlocked yet.
 * When every regular achievement is unlocked, unlocks the secret one too.
 * @param {object} state - Current state.
 * @param {string} id - Id of the achievement.
 * @returns {object} The new state.
 */
function unlock(state, id) {
  if (state.unlocked.includes(id)) return state;
  const next = { ...state, unlocked: [...state.unlocked, id], queue: [...state.queue, id] };
  const allDone = REGULAR.every((regular) => next.unlocked.includes(regular));
  return allDone ? unlock(next, 'completionist') : next;
}

/**
 * Works out what a visitor's action unlocks.
 * @param {object} state - Current state.
 * @param {{ type: string }} action - What happened: open, light, monitor, settings, cv or dismiss.
 * @returns {object} The new state.
 */
function reducer(state, action) {
  switch (action.type) {
    case 'open': {
      const next = { ...state, opened: addOnce(state.opened, action.page) };
      return next.opened.length === menuItems.length ? unlock(next, 'explorer') : next;
    }
    case 'light':
      return action.on && action.time === 'night' ? unlock(state, 'mood-lighting') : state;
    case 'monitor':
      return action.on ? state : unlock(state, 'power-nap');
    case 'settings': {
      const { weather, time } = action.changes;
      let next = state;
      if (time === 'sunset') next = unlock(next, 'golden-hour');
      if (weather && weather !== 'live') {
        next = { ...next, weathers: addOnce(next.weathers, weather) };
        if (weather === 'storm') next = unlock(next, 'storm-chaser');
        if (next.weathers.length === WEATHERS.length) next = unlock(next, 'forecaster');
      }
      return next;
    }
    case 'cv':
      return unlock(state, 'hire-me');
    case 'dismiss':
      return { ...state, queue: state.queue.slice(1) };
    default:
      return state;
  }
}

/**
 * Keeps track of the achievements.
 * @returns {{
 *   unlocked: string[],
 *   toast: string | null,
 *   report: (action: object) => void,
 *   dismiss: () => void
 * }} Unlocked ids, the notification to show now, a function to report what the visitor did,
 * and one to close the notification.
 */
export function useAchievements() {
  const [state, dispatch] = useReducer(reducer, START);
  const dismiss = useCallback(() => dispatch({ type: 'dismiss' }), []);
  return { unlocked: state.unlocked, toast: state.queue[0] ?? null, report: dispatch, dismiss };
}