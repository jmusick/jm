import './App.css'
import { useState } from 'react'
import {
  FiBriefcase,
  FiChevronDown,
  FiDownload,
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiLinkedin,
  FiMonitor,
  FiServer,
} from 'react-icons/fi'
import ContactForm from './components/ContactForm.jsx'
import {
  categorizedSkills,
  displayProjectGroups,
  experience,
  featuredProjectNames,
  githubUrl,
  linkedInUrl,
  screenshotWidths,
} from './data/portfolio.js'

const categoryIcons = {
  'Front End': FiMonitor,
  'Back End': FiServer,
  'Platforms & Tools': FiLayers,
  Business: FiBriefcase,
}

function App() {
  const version = __APP_VERSION__

  const [activeExperienceKey, setActiveExperienceKey] = useState(
    `${experience[0].company}-${experience[0].range}`
  )

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="site-shell" id="top">
        <nav className="site-nav" aria-label="Main navigation">
          <a className="wordmark" href="#top" aria-label="Justin Musick, back to top">
            <img className="brand-mark" src="/jm-keystone.webp" alt="" width="1774" height="887" />
          </a>
          <div className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
        <header className="hero">
          <div className="hero-identity">
            <p className="hero-name">Justin Musick</p>
            <h1>Senior Java & <span className="role-phrase">Full-Stack</span> Software Engineer</h1>
          </div>
          <div className="hero-copy">
            <p className="lede">
              I modernize enterprise healthcare platforms used by thousands of
              people. I also develop and support 20+ configurable portals that
              serve millions.
            </p>
            <div className="cta-row">
              <a className="btn btn-primary" href="#projects">
                View projects
              </a>
              <a className="btn btn-secondary" href="#contact">
                Contact me
              </a>
            </div>
            <div className="hero-profile-links">
              <a
                className="profile-link"
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <FiGithub aria-hidden="true" /> GitHub
              </a>
              <a
                className="profile-link"
                href={linkedInUrl}
                target="_blank"
                rel="noreferrer"
              >
                <FiLinkedin aria-hidden="true" /> LinkedIn
              </a>
              <a className="profile-link" href="/resume.pdf" download>
                <FiDownload aria-hidden="true" /> Resume (PDF)
              </a>
            </div>
          </div>
        </header>

        <main id="main">
          <section className="panel" id="projects">
            <div className="projects-heading">
              <h2 className="section-title">Projects</h2>
              <p>Healthcare systems, web apps, and independent projects.</p>
            </div>
            {displayProjectGroups.map((group) => (
              <div
                className={`project-group ${group.className}`}
                key={group.title}
              >
                <h3 className="project-group-title">{group.title}</h3>
                <div className="project-grid">
                  {group.projects.map((project) => (
                    <article
                      className={`project-card ${
                        featuredProjectNames.has(project.name)
                          ? 'featured-project'
                          : project.image ? 'supporting-project' : ''
                      }`}
                      key={project.name}
                    >
                      {project.image && (
                        <a
                          className="project-preview"
                          href={project.liveLink}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${project.name} website`}
                        >
                          <img
                            src={`${project.image}-800.webp`}
                            srcSet={screenshotWidths
                              .map((width) => `${project.image}-${width}.webp ${width}w`)
                              .join(', ')}
                            sizes={
                              featuredProjectNames.has(project.name)
                                ? '(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 683px'
                                : '(max-width: 700px) 112px, 160px'
                            }
                            width="1400"
                            height="875"
                            alt={`${project.name} preview`}
                            className="project-image"
                            loading="lazy"
                          />
                        </a>
                      )}
                      <div className="project-copy">
                        <h4>{project.name}</h4>
                        <p>{project.description}</p>
                        <div className="project-card-footer">
                          <ul className="project-stack">
                            {project.stack
                              .split(',')
                              .map((item) => item.trim())
                              .filter(Boolean)
                              .sort((a, b) => a.localeCompare(b))
                              .map((item) => (
                                <li key={`${project.name}-${item}`}>{item}</li>
                              ))}
                          </ul>
                          <div className="project-links">
                            {project.liveLink && project.liveLinkText && (
                              <a
                                href={project.liveLink}
                                target="_blank"
                                rel="noreferrer"
                                className="project-live-button"
                              >
                                <FiExternalLink aria-hidden="true" />{' '}
                                {project.liveLinkText}
                              </a>
                            )}
                            {project.link && project.linkText && (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <FiGithub aria-hidden="true" />{' '}
                                {project.linkText}
                              </a>
                            )}
                            {project.secondaryLink &&
                              project.secondaryLinkText && (
                                <a
                                  href={project.secondaryLink}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <FiGithub aria-hidden="true" />{' '}
                                  {project.secondaryLinkText}
                                </a>
                              )}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <section className="panel split-section" id="about">
            <h2 className="section-title">About</h2>
            <div className="about-content">
              <p className="about-description">
                I’m a senior Java and full-stack engineer. My work includes
                modernizing enterprise healthcare systems, building secure
                applications for customers and internal teams, and reviewing peer
                code. Earlier in my career, I built IT service divisions, managed
                technical staff, and worked directly with company leadership.
                I’m drawing on that experience as I work toward technical
                leadership and engineering management.
              </p>
              <aside className="profile-snapshot">
                <h3>At a glance</h3>
                <dl className="snapshot">
                  <div>
                    <dt>Based in</dt>
                    <dd>Sandusky, Ohio</dd>
                  </div>
                  <div>
                    <dt>Currently</dt>
                    <dd>Associate Software Engineer at Optum</dd>
                  </div>
                  <div>
                    <dt>Focus</dt>
                    <dd>
                      Java, full-stack modernization, and technical leadership
                    </dd>
                  </div>
                </dl>
                <p>
                  Remote preferred; open to opportunities within roughly one hour of
                  Sandusky.
                </p>
              </aside>
            </div>
          </section>

          <section className="panel split-section" id="experience">
            <div className="section-heading">
              <h2 className="section-title">Experience</h2>
              <p>My path from IT support to software engineering.</p>
            </div>
            <div className="timeline">
              {experience.map((role, index) => {
                const roleKey = `${role.company}-${role.range}`
                const isRecentRole = index === 0
                const isOpen = activeExperienceKey === roleKey

                return (
                  <details
                    className={`timeline-item ${isRecentRole ? 'recent-role' : 'older-role'}`}
                    key={roleKey}
                    open={isOpen}
                  >
                    <summary
                      onClick={(event) => {
                        event.preventDefault()
                        setActiveExperienceKey(isOpen ? null : roleKey)
                      }}
                    >
                      <div className="summary-main">
                        <span className="role-title">{role.title}</span>
                        <span className="meta">{role.company}</span>
                      </div>
                      <span className="role-range">{role.range}</span>
                      <span className="exp-indicator" aria-hidden="true">
                        <FiChevronDown className="chevron" />
                      </span>
                    </summary>
                    <ul>
                      {role.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </details>
                )
              })}
            </div>
          </section>

          <section className="panel split-section" id="skills">
            <div className="section-heading">
              <h2 className="section-title">Skills</h2>
              <p>Languages, platforms, and working knowledge.</p>
            </div>
            <div className="skills-columns">
              {Object.entries(categorizedSkills).map(
                ([category, categorySkills]) => {
                  const CategoryIcon = categoryIcons[category]

                  return (
                    <div className="skills-column" key={category}>
                      <h3 className="skills-category-title">
                        <CategoryIcon aria-hidden="true" />
                        <span>{category}</span>
                      </h3>
                      <ul className="skill-list">
                        {categorySkills.map((skill) => (
                          <li key={skill}>{skill}</li>
                        ))}
                      </ul>
                    </div>
                  )
                }
              )}
            </div>
          </section>

          <section className="panel split-section" id="contact">
            <div className="section-heading contact-copy">
              <h2 className="section-title">Contact</h2>
              <p>Have a role or project in mind? Send me a message.</p>
              <noscript>
                <p>
                  The contact form needs JavaScript. You can also reach me on
                  LinkedIn.
                </p>
              </noscript>
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noreferrer"
                className="profile-link"
              >
                <FiLinkedin aria-hidden="true" /> Connect on LinkedIn
              </a>
            </div>

            <ContactForm />
          </section>
        </main>

        <footer className="footer">
          <p>Justin Musick</p>
          <p className="footer-version">v{version}</p>
          <div className="footer-links">
            <a
              href="https://github.com/jmusick/jm"
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub aria-hidden="true" /> GitHub
            </a>
            <a href="/sitemap.xml" target="_blank" rel="noreferrer">
              Sitemap
            </a>
            <a href="#top">Back to top</a>
          </div>
        </footer>
      </div>
    </>
  )
}

export default App
