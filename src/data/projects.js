/**
 * Projects shown in the Projects page, in display order.
 * @type {{
 *   id: string,
 *   title: string,
 *   icon?: string,
 *   stack: string,
 *   badge?: string
 *   status: 'completed' | 'in-progress',
 *   progress?: number,
 *   year: number,
 *   description: string[],
 *   images?: string[],
 *   links?: { label: string, url: string }[]
 * }[]}
 *
 * id: short name with no spaces, used in the address bar.
 * icon: custom folder icon; the default folder is used if missing.
 * stack: main technologies, shown under the folder.
 * badge: identifier of the technology, on top of the folder
 * progress: 0–100, only for in-progress projects.
 * description: one string per paragraph.
 * images: screenshots, kept in public/projects/<id>/.
 * links: buttons at the bottom (demo, source code, ...).
 */
export const projects = [
  {
    id: 'portfolio',
    title: 'Portfolio',
    stack: 'React · Vite',
    badge: '/sprites/icons/react.svg',
    status: 'in-progress',
    progress: 70,
    year: 2026,
    description: [
      'Placeholder: what the project is, in one or two sentences.',
      'Placeholder: how you built it, the interesting problems you solved, and what you learned.',
    ],
    links: [
      { label: 'Source code', url: 'https://github.com/AntonioPirani/antoniopirani.github.io' },
    ],
  },
  {
    id: 'example-project',
    title: 'Example project',
    stack: 'Java · Spring Boot',
    badge: '/sprites/icons/vite.svg',
    status: 'completed',
    year: 2025,
    description: [
      'Placeholder: what the project does.',
      'Placeholder: your role, the main challenges, and the result.',
    ],
    images: ['/projects/example-project/screenshot-1.png'],
    links: [
      { label: 'Live demo', url: 'https://...' },
      { label: 'Source code', url: 'https://github.com/...' },
    ],
  },
];