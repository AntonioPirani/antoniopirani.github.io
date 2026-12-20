import './PageHost.css';
import ExplorerWindow from './explorer/ExplorerWindow';
import ProjectsPage from './projects/ProjectsPage';
import AboutPage from './about/AboutPage';
import ContactPage from './contact/ContactPage';

/**
 * A temporary page for sections that aren't built yet.
 * @param {object} props - The same props every page receives.
 */
function PlaceholderPage(props) {
  const item = props.items[props.selected];
  return (
    <ExplorerWindow {...props} title={item.label} path={[{ label: item.label }]}>
      <p>Coming soon.</p>
    </ExplorerWindow>
  );
}

/** Which component shows which menu entry. Entries not listed use the placeholder. */
const PAGES = {
  projects: ProjectsPage,
  about: AboutPage,
  contact: ContactPage,
};

/**
 * Shows the page of the opened menu entry, fading it in after the zoom and out before closing.
 * @param {object} props
 * @param {{ id: string, label: string }[]} props.items - All menu entries.
 * @param {number} props.selected - Index of the opened entry.
 * @param {(index: number) => void} props.onNavigate - Switches to another page.
 * @param {() => void} props.onClose - Closes the page.
 * @param {boolean} props.closing - Fades the page out when true.
 */
function PageHost({ items, selected, onNavigate, onClose, closing }) {
  const Page = PAGES[items[selected].id] || PlaceholderPage;

  return (
    <div className={closing ? 'page-host closing' : 'page-host'}>
      <Page items={items} selected={selected} onNavigate={onNavigate} onClose={onClose} />
    </div>
  );
}

export default PageHost;