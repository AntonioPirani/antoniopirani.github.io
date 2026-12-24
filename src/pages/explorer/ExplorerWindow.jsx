import './ExplorerWindow.css';
import { useEffect, useRef, useState } from 'react';
import { drives } from '../../data/links';

const ROOT = 'C:\\Users\\Antonio\\';
const ICONS = '/sprites/icons/';

/** Whether the browser can colour text found by the search (CSS Custom Highlight API). */
const CAN_HIGHLIGHT = typeof CSS !== 'undefined' && 'highlights' in CSS;

/**
 * Finds every occurrence of a text inside an element, ignoring upper and lower case.
 * Hidden text is skipped, except inside elements marked with data-find-section
 * (e.g. tabs that aren't open): those matches are kept, with the section they belong to.
 * @param {HTMLElement} root - Where to search.
 * @param {string} text - What to look for.
 * @returns {{ range: Range, section: HTMLElement | null }[]} The matches, in page order.
 */
function findMatches(root, text) {
  const needle = text.toLowerCase();
  const matches = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement;
    if (parent.closest('select, option')) continue; // can't be coloured
    const section = parent.closest('[data-find-section]');
    if (!section && parent.getClientRects().length === 0) continue; // hidden text

    const haystack = node.textContent.toLowerCase();
    let i = haystack.indexOf(needle);
    while (i !== -1) {
      const range = document.createRange();
      range.setStart(node, i);
      range.setEnd(node, i + needle.length);
      matches.push({ range, section });
      i = haystack.indexOf(needle, i + needle.length);
    }
  }
  return matches;
}

/**
 * Counts the matches of each section.
 * @param {{ section: HTMLElement | null }[]} matches - The matches.
 * @returns {Object<string, number>} Section name → number of matches.
 */
function countBySection(matches) {
  const counts = {};
  for (const { section } of matches) {
    if (!section) continue;
    const name = section.dataset.findSection;
    counts[name] = (counts[name] ?? 0) + 1;
  }
  return counts;
}

/**
 * Colours every match, marks the current one, and scrolls to it.
 * @param {{ range: Range }[]} matches - All matches.
 * @param {number} index - Which match is the current one; -1 for none.
 */
function showMatches(matches, index) {
  if (CAN_HIGHLIGHT) {
    CSS.highlights.set('find', new Highlight(...matches.map((m) => m.range)));
    if (matches[index]) CSS.highlights.set('find-current', new Highlight(matches[index].range));
    else CSS.highlights.delete('find-current');
  }
  // Wait one frame, so a section that has just been opened is on screen.
  requestAnimationFrame(() => {
    matches[index]?.range.startContainer.parentElement.scrollIntoView({ block: 'center' });
  });
}

/** Removes the search colours from the page. */
function clearMatches() {
  if (!CAN_HIGHLIGHT) return;
  CSS.highlights.delete('find');
  CSS.highlights.delete('find-current');
}

/**
 * The shared file-explorer window used by every page:
 * title bar, navigation toolbar, sidebar, and a scrollable content area.
 * The search box finds text in the page, unless the page handles the search itself.
 * @param {object} props
 * @param {string} props.title - Text in the title bar.
 * @param {{ label: string, onClick?: () => void }[]} props.path - Address bar parts; parts with onClick are clickable.
 * @param {{ id: string, label: string, icon: string }[]} props.items - Pages listed in the sidebar.
 * @param {number} props.selected - Index of the current page.
 * @param {(index: number) => void} props.onNavigate - Called when a sidebar page is clicked.
 * @param {() => void} props.onClose - Called when the close button is clicked.
 * @param {() => void} [props.onBack] - Back arrow; disabled if missing.
 * @param {() => void} [props.onForward] - Forward arrow; disabled if missing.
 * @param {() => void} [props.onUp] - Up arrow; disabled if missing.
 * @param {string} [props.contentKey] - Changing it resets the content's scroll position and the find.
 * @param {{ value: string, onChange: (value: string) => void }} [props.search]
 *   Lets the page handle the search box itself (e.g. to filter a list).
 *   If missing, the box finds text in the page.
 * @param {{ open: boolean, count: number, onToggle: (open: boolean) => void, panel: React.ReactNode }} [props.filter]
 *   Makes the filter button work: whether its panel is open, how many filters are on,
 *   and what the panel shows. Greyed out if missing.
 * @param {(counts: Object<string, number>) => void} [props.onFindChange]
 *   Called with the number of matches in each data-find-section, e.g. to mark tabs.
 * @param {(section: string) => void} [props.onFindSection]
 *   Called when the next match is in a hidden data-find-section, so the page can open it.
 * @param {React.ReactNode} props.children - Page content.
 */
function ExplorerWindow({
  title,
  path,
  items,
  selected,
  onNavigate,
  onClose,
  onBack,
  onForward,
  onUp,
  contentKey,
  search,
  filter,
  onFindChange,
  onFindSection,
  children,
}) {
  const filterRef = useRef(null);
  const contentRef = useRef(null);
  const matchesRef = useRef([]);

  // Find in page. key: the content the find belongs to; when the content changes, it no longer counts.
  const [find, setFind] = useState({ text: '', key: contentKey, count: 0, index: -1 });
  const findMode = !search;
  const findActive = findMode && find.key === contentKey && find.text.trim() !== '';

  // Closes the filter panel when clicking anywhere outside it.
  useEffect(() => {
    if (!filter?.open) return;
    function onPointerDown(e) {
      if (!filterRef.current.contains(e.target)) filter.onToggle(false);
    }
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [filter]);

  // Removes the find colours when the content changes or the window closes.
  useEffect(() => clearMatches, [contentKey, findMode]);

  /**
   * Finds a text in the page and jumps to the first visible match.
   * @param {string} text - What the visitor typed.
   */
  function changeFind(text) {
    const matches = text.trim() ? findMatches(contentRef.current, text.trim()) : [];
    const first = matches.findIndex((m) => !m.section?.hidden);
    matchesRef.current = matches;
    setFind({ text, key: contentKey, count: matches.length, index: first });
    if (matches.length > 0) showMatches(matches, first);
    else clearMatches();
    onFindChange?.(countBySection(matches));
  }

  /**
   * Jumps to the next or previous match, going round at the ends.
   * Opens the match's section first if it's hidden.
   * @param {1 | -1} step - 1 for the next match, -1 for the previous one.
   */
  function stepFind(step) {
    if (!findActive || find.count === 0) return;
    const index = find.index === -1 && step === -1
      ? find.count - 1
      : (find.index + step + find.count) % find.count;

    const match = matchesRef.current[index];
    if (match.section?.hidden) onFindSection?.(match.section.dataset.findSection);
    setFind({ ...find, index });
    showMatches(matchesRef.current, index);
  }

  const searchValue = search ? search.value : find.key === contentKey ? find.text : '';

  return (
    <div className="explorer">
      <div className="explorer-titlebar">
        <span className="explorer-title">{title}</span>
        <div className="explorer-controls">
          <span className="explorer-control" aria-hidden="true">
            <img src={`${ICONS}minimise.svg`} alt="" />
          </span>
          <span className="explorer-control" aria-hidden="true">
            <img src={`${ICONS}maximise.svg`} alt="" />
          </span>
          <button className="explorer-control explorer-close" onClick={onClose} aria-label="Close" title="Close and go back to the room">
            <img src={`${ICONS}close.svg`} alt="" />
          </button>
        </div>
      </div>

      <div className="explorer-toolbar">
        <div className="explorer-nav">
          <button onClick={onBack} disabled={!onBack} aria-label="Back" title="Back">←</button>
          <button onClick={onForward} disabled={!onForward} aria-label="Forward" title="Forward">→</button>
          <button onClick={onUp} disabled={!onUp} aria-label="Up one level" title="Up one level">↑</button>
        </div>
        <div className="explorer-address">
          {ROOT}
          {path.map((part, i) => (
            <span key={i}>
              {i > 0 && '\\'}
              {part.onClick ? (
                <button className="explorer-crumb" onClick={part.onClick} title={`Go to ${part.label}`}>{part.label}</button>
              ) : (
                part.label
              )}
            </span>
          ))}
        </div>

        <div className="explorer-filter-wrap" ref={filterRef}>
          <button
            className={filter?.open ? 'explorer-filter open' : 'explorer-filter'}
            onClick={() => filter.onToggle(!filter.open)}
            disabled={!filter}
            aria-expanded={filter ? filter.open : undefined}
            aria-label="Filter"
            title={filter ? 'Filter' : 'Nothing to filter here'}
          >
            <img src={`${ICONS}filter.svg`} alt="" />
            {filter?.count > 0 && <span className="explorer-filter-count">{filter.count}</span>}
          </button>
          {filter?.open && (
            <div
              className="explorer-filter-panel"
              role="dialog"
              aria-label="Filters"
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  e.stopPropagation(); // close only the panel, not the page
                  filter.onToggle(false);
                }
              }}
            >
              {filter.panel}
            </div>
          )}
        </div>

        <div className="explorer-search-wrap">
          <input
            className="explorer-search"
            type="search"
            placeholder={search ? 'Search projects' : 'Find in page'}
            value={searchValue}
            onChange={(e) => (search ? search.onChange(e.target.value) : changeFind(e.target.value))}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && searchValue) e.stopPropagation(); // Esc clears the text first
              if (e.key === 'Enter' && findMode) stepFind(e.shiftKey ? -1 : 1);
            }}
            aria-label={search ? 'Search projects' : 'Find in page'}
            title={search ? 'Search projects' : 'Find in page (Enter: next, Shift+Enter: previous)'}
          />
          {findActive && (
            <span className="explorer-search-count" aria-live="polite">
              {find.count === 0 ? '0/0' : `${find.index === -1 ? '–' : find.index + 1}/${find.count}`}
            </span>
          )}
        </div>
      </div>

      <div className="explorer-body">
        <nav className="explorer-sidebar">
          <p className="explorer-heading">Quick access</p>
          {items.map((item, i) => (
            <button
              key={item.id}
              className={i === selected ? 'explorer-link active' : 'explorer-link'}
              onClick={() => onNavigate(i)}
              title={`Open ${item.label}`}
            >
              <img className="explorer-link-icon" src={item.icon} alt="" />
              {item.label}
            </button>
          ))}

          <hr className="explorer-divider" />

          <p className="explorer-heading">Network</p>
          {drives.map((drive) => (
            <a key={drive.id} className="explorer-link" href={drive.url} target="_blank" rel="noreferrer">
              <img className="explorer-link-icon" src={drive.icon} alt="" />
              {drive.label}
            </a>
          ))}
        </nav>
        <main key={contentKey} ref={contentRef} className="explorer-content">{children}</main>
      </div>
    </div>
  );
}

export default ExplorerWindow;