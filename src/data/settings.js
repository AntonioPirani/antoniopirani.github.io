/** Default values of every option. "live" means: use the real weather or time. */
export const DEFAULT_SETTINGS = {
  weather: 'live',
  time: 'live',
  location: 'klu',
  theme: 'auto',            // 'light' | 'dark' | 'auto'
  themeFollowsRoom: false,   // Auto: true = follows the room, false = follows the PC
  reduceMotion: false,
  skipZoom: false,
  lightEffect: false,
};