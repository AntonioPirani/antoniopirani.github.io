import { useEffect } from 'react';
import './AchievementToast.css';
import { ACHIEVEMENTS } from '../data/achievements';

const SHOWN_FOR = 4000; // milliseconds

/**
 * Notification in the bottom-right corner when an achievement is unlocked.
 * Closes by itself after a few seconds.
 * @param {object} props
 * @param {string} props.id - Id of the unlocked achievement.
 * @param {() => void} props.onDone - Called when it closes.
 */
function AchievementToast({ id, onDone }) {
  const achievement = ACHIEVEMENTS.find((a) => a.id === id);

  useEffect(() => {
    const timer = setTimeout(onDone, SHOWN_FOR);
    return () => clearTimeout(timer);
  }, [onDone]);

  if (!achievement) return null; // unknown id? -> show nothing instead of crashing

  return (
    <div className={achievement.secret ? 'toast secret' : 'toast'} role="status">
      <img className="toast-icon" src={achievement.icon} alt="" />
      <div className="toast-text">
        <p className="toast-title">
          {achievement.secret ? 'Secret achievement unlocked' : 'Achievement unlocked'}
        </p>
        <p className="toast-name">{achievement.label}</p>
        <p className="toast-description">{achievement.description}</p>
      </div>
      <button className="toast-close" onClick={onDone} title="Close" aria-label="Close">
        <img src="/sprites/icons/close.svg" alt="" width="12" />
      </button>
    </div>
  );
}

export default AchievementToast;