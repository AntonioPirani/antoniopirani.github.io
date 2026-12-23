/**
 * Entries of the main menu, in display order.
 * preview: image shown on the monitor when the entry is selected.
 * turn: sprite sheet of that image turning with the monitor (8 frames, each the size of area).
 * area: where the preview (and each turn frame) sits on the scene, in art pixels.
 * @type {{
 *   id: string,
 *   label: string,
 *   preview: string,
 *   turn: string,
 *   area: { x: number, y: number, w: number, h: number }
 * }[]}
 */
export const menuItems = [
  {
    id: 'projects',
    label: 'My projects',
    icon: '/sprites/icons/folder.svg',
    preview: '/sprites/screens/projects.png',
    previewDark: '/sprites/screens/projects_dark.png',
    turn: '/sprites/screens/animation/projects_turn.png',
    turnDark: '/sprites/screens/animation/projects_dark_turn.png',
    area: { x: 375, y: 85, w: 90, h: 63 },
  },
  {
    id: 'about',
    label: 'About me',
    icon: '/sprites/icons/about.svg',
    preview: '/sprites/screens/about.png',
    previewDark: '/sprites/screens/about_dark.png',
    turn: '/sprites/screens/animation/about_turn.png',
    turnDark: '/sprites/screens/animation/about_dark_turn.png',
    area: { x: 359, y: 61, w: 84, h: 63 },
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: '/sprites/icons/contact.svg',
    preview: '/sprites/screens/contact.png',
    previewDark: '/sprites/screens/contact_dark.png',
    turn: '/sprites/screens/animation/contact_turn.png',
    turnDark: '/sprites/screens/animation/contact_dark_turn.png',
    area: { x: 345, y: 75, w: 84, h: 63 },
  },
  {
    id: 'options',
    label: 'Options',
    icon: '/sprites/icons/options.svg',
    preview: '/sprites/screens/options.png',
    previewDark: '/sprites/screens/options_dark.png',
    turn: '/sprites/screens/animation/options_turn.png',
    turnDark: '/sprites/screens/animation/options_dark_turn.png',
    area: { x: 388, y: 72, w: 84, h: 63 },
  },
];