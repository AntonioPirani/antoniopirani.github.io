/**
 * Every achievement, in the order shown in Options.
 * @type {{ id: string, label: string, description: string, icon: string }[]}
 */
export const ACHIEVEMENTS = [
  { id: 'explorer', label: 'Explorer', description: 'Open every page.', icon: '/sprites/icons/folder.svg' },
  { id: 'golden-hour', label: 'Golden hour', description: 'Switch the room to sunset in Options.', icon: '/sprites/icons/options/sunset.svg' },
  { id: 'mood-lighting', label: 'Mood lighting', description: 'Turn on the lamp at night.', icon: '/sprites/icons/options/light.svg' },
  { id: 'storm-chaser', label: 'Storm chaser', description: 'Bring a storm to the window.', icon: '/sprites/icons/options/storm.svg' },
  { id: 'forecaster', label: 'Forecaster', description: 'Try every kind of weather.', icon: '/sprites/icons/options/cloudy.svg' },
  { id: 'power-nap', label: 'Power nap', description: 'Switch the monitor off.', icon: '/sprites/icons/options/power.svg' },
  { id: 'hire-me', label: 'Hire me!', description: 'View or download my CV.', icon: '/sprites/icons/hire.svg' },
  { id: 'completionist', label: 'Completionist', description: 'Unlock every other achievement.', icon: '/sprites/icons/trophy.svg', secret: true },
];