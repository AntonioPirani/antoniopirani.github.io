/**
 * The passport-style card at the top of the About page:
 * photo and CV buttons on the left, personal fields on the right.
 * @param {object} props
 * @param {object} props.about - The content from data/about.js.
 * @param {(action: object) => void} props.onReport - Tells the achievements what the visitor did.
 */
function Passport({ about, onReport }) {
  const name = about.passport.find((f) => f.label === 'Name').value;
  const [first, ...rest] = name.toUpperCase().split(' ');
  const mrz = `P<PORTFOLIO<<${rest.join('<')}<<${first}`.padEnd(44, '<');

  return (
    <section className="passport">
      <div className="passport-head">
        <span>Portfolio</span>
        <span>ID · 001</span>
      </div>

      <div className="passport-body">
        <div className="passport-left">
          <img className="passport-photo" src={about.photo} alt={about.photoAlt} width="120" />
          <a className="cv-button" href={about.cv.file} download title="Download my CV as a PDF" onClick={() => onReport({ type: 'cv' })}>
            <img className="cv-button-icon" src="/sprites/icons/download.svg" alt="" width="16" />
            Download CV
          </a>
          <a
            className="cv-button secondary"
            href={about.cv.file}
            target="_blank"
            rel="noreferrer"
            title="Open my CV in a new tab"
            onClick={() => onReport({ type: 'cv' })}
          >
            <img className="cv-button-icon" src="/sprites/icons/scan.svg" alt="" width="16" />
            View CV
          </a>
          <p className="cv-info">{about.cv.info}</p>
        </div>

        <dl className="passport-fields">
          {about.passport.map((field) => (
            <div key={field.label} className={field.wide ? 'passport-field wide' : 'passport-field'}>
              <dt>{field.label}</dt>
              <dd>
                {Array.isArray(field.value)
                  ? field.value.map((line) => <span key={line} className="passport-line">{line}</span>)
                  : field.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="passport-mrz" aria-hidden="true">{mrz}</div>
    </section>
  );
}

export default Passport;