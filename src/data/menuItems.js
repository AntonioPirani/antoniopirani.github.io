/**
 * Entries of the main menu, in display order.
 * preview: image shown on the monitor when the entry is selected.
 * area: where that image sits on the scene, in art pixels.
 * @type {{ id: string, label: string, preview: string, area: { x: number, y: number, w: number } }[]}
 */
export const menuItems = [
  { id: 'projects', label: 'My projects', preview: '/sprites/screens/projects.png', area: { x: 375, y: 85, w: 63 } },
  { id: 'about', label: 'About me', preview: '/sprites/screens/about.png', area: { x: 359, y: 61, w: 63 } },
  { id: 'contact', label: 'Contact', preview: '/sprites/screens/contact.png', area: { x: 345, y: 75, w: 63 } },
  { id: 'options', label: 'Options', preview: '/sprites/screens/options.png', area: { x: 388, y: 72, w: 63 } },
];