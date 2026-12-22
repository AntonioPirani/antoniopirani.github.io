import './AboutPage.css';
import ExplorerWindow from '../explorer/ExplorerWindow';
import Passport from './Passport';
import { about } from '../../data/about';

/**
 * A list of timeline entries (experience or education).
 * @param {object} props
 * @param {{ role: string, place: string, location: string, dates: string, summary: string }[]} props.entries
 */
function Timeline({ entries }) {
  return (
    <ol className="timeline">
      {entries.map((entry) => (
        <li key={entry.role + entry.place}>
          <p className="timeline-title"><b>{entry.role}</b> · {entry.place}</p>
          <p className="timeline-meta">{entry.dates} · {entry.location}</p>
          <p>{entry.summary}</p>
        </li>
      ))}
    </ol>
  );
}

/**
 * The About me page: passport card, bio, skills, experience, education, languages, interests.
 * @param {object} props
 * @param {{ id: string, label: string }[]} props.items - Pages for the sidebar.
 * @param {number} props.selected - Index of this page in items.
 * @param {(index: number) => void} props.onNavigate - Switches to another page.
 * @param {() => void} props.onClose - Closes the explorer.
 * @param {(action: object) => void} props.onReport - Tells the achievements what the visitor did.
 */
function AboutPage({ items, selected, onNavigate, onClose, onReport }) {
  const contactIndex = items.findIndex((item) => item.id === 'contact');

  return (
    <ExplorerWindow
      title="About me"
      path={[{ label: 'About me' }]}
      items={items}
      selected={selected}
      onNavigate={onNavigate}
      onClose={onClose}
    >
      <div className="about">
        <div className="about-main">
          <Passport about={about} onReport={onReport} />

          <h2>About</h2>
          {about.bio.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}

          <h2>Experience</h2>
          <Timeline entries={about.experience} />

          <h2>Education</h2>
          <Timeline entries={about.education} />

        </div>

        <aside className="about-side">
          <h2>Skills</h2>
          <dl className="skills">
            {about.skills.map((group) => (
              <div key={group.group} className="skill-row">
                <dt>{group.group}</dt>
                <dd>{group.items.join(' · ')}</dd>
              </div>
            ))}
          </dl>

          <h2>Languages</h2>
          <ul className="about-languages">
            {about.languages.map((lang) => (
              <li key={lang.name}><b>{lang.name}</b> · {lang.level}</li>
            ))}
          </ul>

          <h2>Interests</h2>
          <p className="about-interests">{about.interests.join(' · ')}</p>
          
          <div className="about-cta">
            <button className="cv-button" onClick={() => onNavigate(contactIndex)} title="Go to the Contact page">
              Go to Contact →
            </button>
          </div>
        </aside>
      </div>
    </ExplorerWindow>
  );
}

export default AboutPage;