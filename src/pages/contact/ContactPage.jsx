import { useState } from 'react';
import './ContactPage.css';
import ExplorerWindow from '../explorer/ExplorerWindow';
import { contact } from '../../data/contact';
import { drives } from '../../data/links';
import { about } from '../../data/about';

const ICONS = '/sprites/icons/';
const linkedin = drives.find((drive) => drive.id === 'linkedin');

/**
 * Removes "https://" and "www." from a web address, for a shorter display.
 * @param {string} url - Full web address.
 * @returns {string} Address without the prefix.
 */
function shortUrl(url) {
  return url.replace('https://', '').replace('www.', '');
}

/**
 * The Contact page: a card with the email address (copy or open in a mail app),
 * the LinkedIn profile, and the CV download.
 * @param {object} props
 * @param {{ id: string, label: string }[]} props.items - Pages for the sidebar.
 * @param {number} props.selected - Index of this page in items.
 * @param {(index: number) => void} props.onNavigate - Switches page.
 * @param {() => void} [props.onBack] - History back.
 * @param {() => void} [props.onForward] - History forward.
 * @param {() => void} props.onClose - Closes the explorer.
 * @param {(action: object) => void} props.onReport - Tells the achievements what the visitor did
 */
function ContactPage({ items, selected, onNavigate, onBack, onForward, onClose, onReport }) {
  const [copied, setCopied] = useState(false);

  /** Copies the email address and shows "Copied" for a moment. */
  function copyEmail() {
    navigator.clipboard.writeText(contact.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }

  return (
    <ExplorerWindow
      title="Contact"
      path={[{ label: 'Contact' }]}
      items={items}
      selected={selected}
      onNavigate={onNavigate}
      onBack={onBack}
      onForward={onForward}
      onClose={onClose}
    >
      <div className="contact">
        <section className="contact-card">
          <div className="contact-head">
            <span>Contact</span>
            <span aria-hidden="true">✉</span>
          </div>

          <div className="contact-body">
            <p className="contact-label">Email</p>
            <p className="contact-email">{contact.email}</p>

            <div className="contact-row">
              <button
                className={copied ? 'contact-button copied' : 'contact-button'}
                onClick={copyEmail}
                title="Copy my email address"
              >
                <img className="contact-button-icon" src={`${ICONS}copy.svg`} alt="copy email icon" width="16" />
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
              <a
                className="contact-button secondary"
                href={`mailto:${contact.email}`}
                title="Open your email app to write to me"
              >
                <img className="contact-button-icon" src={`${ICONS}send.svg`} alt="send email icon" width="16" />
                Write an email
              </a>
            </div>
            <span className="visually-hidden" aria-live="polite">
              {copied ? 'Email address copied' : ''}
            </span>

            <hr className="contact-divider" />

            <p className="contact-label">LinkedIn</p>
            <a
              className="contact-link"
              href={linkedin.url}
              target="_blank"
              rel="noreferrer"
              title="Open my LinkedIn profile in a new tab"
            >
              <img src={linkedin.icon} alt="" width="22" />
              {shortUrl(linkedin.url)} ↗
            </a>

            <hr className="contact-divider" />

            <a
              className="contact-button secondary"
              href={about.cv.file}
              download
              title="Download my CV as a PDF"
              onClick={() => onReport({ type: 'cv' })}
            >
              <img className="contact-button-icon" src={`${ICONS}download.svg`} alt="download cv icon" width="16" />
              Download CV
            </a>
          </div>
        </section>
      </div>
    </ExplorerWindow>
  );
}

export default ContactPage;