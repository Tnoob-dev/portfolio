import { useEffect, useState } from 'react'
import cvUrl from '../assets/cv-Cristian_Manuel_de_León_Monzón.pdf'
import portrait from '../assets/image.png'
import APP_CONTENT from './content'
import Projects from './Projects'
import SectionHeader from './SectionHeader'
import TechMarquee from './TechMarquee'
import './App.css'

const NAME = 'Cristian Manuel de León Monzón'

const DOWNLOAD_ICON = 'M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z'

const SOCIALS = [
  {
    key: 'github',
    href: 'https://github.com/Tnoob-dev',
    path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
  {
    key: 'linkedin',
    href: 'https://www.linkedin.com/in/cristian-manuel-de-león-monzón-003356288',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    key: 'telegram',
    href: 'https://t.me/TitiLM10',
    path: 'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z',
  },
  {
    key: 'email',
    href: 'mailto:cristiandeleonmonzon@gmail.com',
    path: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z',
  },
]

const NAME_START = 700
const NAME_SPEED = 38

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function useTypewriter(text, { delay = 0, speed = 40 } = {}) {
  const [count, setCount] = useState(() =>
    prefersReducedMotion() ? text.length : 0,
  )
  const [started, setStarted] = useState(() => prefersReducedMotion())

  useEffect(() => {
    if (prefersReducedMotion()) return

    let interval
    const timeout = window.setTimeout(() => {
      setStarted(true)
      interval = window.setInterval(() => {
        setCount((current) => {
          if (current >= text.length) {
            window.clearInterval(interval)
            return current
          }
          return current + 1
        })
      }, speed)
    }, delay)

    return () => {
      window.clearTimeout(timeout)
      window.clearInterval(interval)
    }
  }, [delay, speed, text])

  return {
    typed: text.slice(0, count),
    done: count >= text.length,
    started,
  }
}

function useIsAtBottom() {
  const [isAtBottom, setIsAtBottom] = useState(false)

  useEffect(() => {
    const update = () => {
      const scrollBottom = window.scrollY + window.innerHeight
      const pageHeight = document.documentElement.scrollHeight
      setIsAtBottom(scrollBottom >= pageHeight - 4)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    document.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      window.removeEventListener('scroll', update)
      document.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return isAtBottom
}

function Typewriter({ as: Tag = 'p', text, delay, speed, className }) {
  const { typed, done, started } = useTypewriter(text, { delay, speed })

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{typed}</span>
      {started && !done && <span className="type-caret" aria-hidden="true" />}
    </Tag>
  )
}

function App({ lang = 'en' }) {
  const copy = APP_CONTENT[lang] ?? APP_CONTENT.en
  const isSpanish = lang === 'es'
  const [isFlipped, setIsFlipped] = useState(false)
  const isAtBottom = useIsAtBottom()
  const roleSpeed = Math.round((NAME.length * NAME_SPEED) / copy.role.length)

  return (
    <>
      <a
        className="language-switch"
        href={isSpanish ? '/' : '/es/'}
        hrefLang={isSpanish ? 'en' : 'es'}
        lang={isSpanish ? 'en' : 'es'}
        aria-label={copy.languageSwitchAria}
      >
        {copy.languageSwitch}
      </a>

      <main>
        <section className="hero">
        <div className="hero-main">
          <div className={`content-card${isFlipped ? ' is-flipped' : ''}`}>
            <div className="card-inner">
              <div
                className="card-face card-face--front"
                aria-hidden={isFlipped}
                inert={isFlipped ? true : undefined}
              >
                <img
                  className="portrait"
                  src={portrait}
                  alt={copy.portraitAlt}
                />
                <div className="content-copy">
                  <Typewriter
                    as="h1"
                    text={NAME}
                    delay={NAME_START}
                    speed={NAME_SPEED}
                  />
                  <Typewriter
                    as="p"
                    className="role"
                    text={copy.role}
                    delay={NAME_START}
                    speed={roleSpeed}
                  />
                  <div className="actions">
                    {SOCIALS.map((social, index) => (
                      <a
                        key={social.key}
                        className="social-button"
                        style={{ '--i': index }}
                        href={social.href}
                        {...(social.href.startsWith('http')
                          ? { target: '_blank', rel: 'noreferrer' }
                          : {})}
                        aria-label={copy.socialLabels[social.key]}
                        title={copy.socialLabels[social.key]}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <path d={social.path} />
                        </svg>
                      </a>
                    ))}
                    <a
                      className="social-button social-button--download"
                      style={{ '--i': SOCIALS.length }}
                      href={cvUrl}
                      download="CV-Cristian-Manuel-de-León-Monzón.pdf"
                      aria-label={copy.socialLabels.download}
                      title={copy.socialLabels.download}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d={DOWNLOAD_ICON} />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              <div
                className="card-face card-face--back"
                aria-hidden={!isFlipped}
                inert={!isFlipped ? true : undefined}
              >
                <div className="card-back-content">
                  <h2 className="card-back-kicker">{copy.card.moreAbout}</h2>
                  <dl className="card-back-details">
                    <div className="card-back-item">
                      <dt>{copy.card.student}</dt>
                      <dd>{copy.card.studentValue}</dd>
                    </div>
                    <div className="card-back-item">
                      <dt>{copy.card.location}</dt>
                      <dd>Matanzas, Cuba</dd>
                    </div>
                    <div className="card-back-item">
                      <dt>{copy.card.phone}</dt>
                      <dd>
                        <a href="tel:+5355206611">+53 5 5206611</a>
                      </dd>
                    </div>
                    <div className="card-back-item">
                      <dt>{copy.card.owner}</dt>
                      <dd>
                        <a
                          href="https://t.me/CL_LibraryBK"
                          target="_blank"
                          rel="noreferrer"
                        >
                          Cinema Library
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="card-flip-trigger"
              onClick={() => setIsFlipped((flipped) => !flipped)}
              aria-pressed={isFlipped}
            >
              {isFlipped ? copy.card.flipBack : copy.card.moreInfo}
            </button>
          </div>
        </div>
        <TechMarquee label={copy.sections.technologies} />
      </section>

      <section className="summary" aria-labelledby="summary-title">
        <SectionHeader id="summary-title">{copy.sections.summary}</SectionHeader>
        <p className="summary-text">{copy.summary}</p>
      </section>

      <section
        className="experience"
        id="experience"
        aria-labelledby="experience-title"
      >
        <SectionHeader id="experience-title">
          {copy.sections.experience}
        </SectionHeader>

        <div className="timeline">
          {copy.experience.map((job) => (
            <article className="timeline-item" key={`${job.role}-${job.company}`}>
              <p className="timeline-date">{job.date}</p>
              <h3>{job.role}</h3>
              <p className="timeline-meta">
                {job.company}
                <span> · {job.location}</span>
              </p>
              <ul className="timeline-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section
        className="education"
        id="education"
        aria-labelledby="education-title"
      >
        <SectionHeader id="education-title">
          {copy.sections.education}
        </SectionHeader>

        <div className="timeline">
          {copy.education.map((entry) => (
            <article
              className="timeline-item"
              key={`${entry.degree}-${entry.institution}`}
            >
              <p className="timeline-date">{entry.date}</p>
              <h3>{entry.degree}</h3>
              <p className="timeline-meta">
                {entry.institution}
                <span> · {entry.location}</span>
              </p>
              {entry.note && <p className="timeline-note">{entry.note}</p>}
            </article>
          ))}
        </div>
      </section>

      <section
        className="skills"
        id="skills"
        aria-labelledby="skills-title"
      >
        <SectionHeader id="skills-title">{copy.sections.skills}</SectionHeader>

        <div className="skills-grid">
          {copy.skills.map((group) => (
            <div className="skill-group" key={group.category}>
              <h3>{group.category}</h3>
              <p className="skill-items">{group.items.join(', ')}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        className="languages"
        id="languages"
        aria-labelledby="languages-title"
      >
        <SectionHeader id="languages-title">
          {copy.sections.languages}
        </SectionHeader>

        <ul className="languages-list">
          {copy.languages.map((language) => (
            <li className="language-item" key={language.name}>
              <span className="language-name">{language.name}</span>
              <span className="language-level">{language.level}</span>
            </li>
          ))}
        </ul>
      </section>

      <Projects lang={lang} />

      <p
        className={`scroll-hint${isAtBottom ? ' scroll-hint--up' : ''}`}
        aria-hidden="true"
      >
        <span>{isAtBottom ? copy.scrollHintUp : copy.scrollHint}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            d={
              isAtBottom
                ? 'M12 20V6M6 12l6-6 6 6'
                : 'M12 4v14M6 12l6 6 6-6'
            }
          />
        </svg>
      </p>
      </main>
    </>
  )
}

export default App
