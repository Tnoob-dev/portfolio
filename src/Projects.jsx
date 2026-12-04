import { useEffect, useState } from 'react'
import SectionHeader from './SectionHeader'

const GITHUB_USERNAME = 'Tnoob-dev'
const GITHUB_REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`
const PORTFOLIO_REPO_URL = 'https://github.com/Tnoob-dev/portfolio'
const PORTFOLIO_REPO_PATTERN = /portfolio/i

// Repositories explicitly removed from the portfolio. Any other public repo
// returned by GitHub, including new ones, stays in the grid. Names are stored
// lowercase and compared case-insensitively.
const DISCARDED_REPOS = new Set(
  [
    'niri-dotfiles',
    'Tnoob-dev',
    'IMDB-scrapper',
    'taker-userbot',
    'BeautySecret-Catalogue',
    'GamesAndCinema_bot',
    'Rick-And-Morty-App',
    'Steam-Linux-Bot',
    'Debian_VPS_Google_Shell',
    'register',
  ].map((name) => name.toLowerCase()),
)

const PROJECT_CATEGORIES = {
  CL_bot: 'Other',
  'RottenTomatoes-Scraper': 'Other',
  KaleidoLauncher: 'Other',
  'todoapp-backend': 'Backend',
  TheBoysAPI: 'Backend',
  'satelliteQuiz-Backend': 'Backend',
  satelliteQuiz: 'Frontend',
  JustPing: 'CLI',
  snake: 'CLI',
  'kinect-vigilance': 'CLI',
  'DS-Menu': 'Data Science',
  'Satellite-Work': 'Data Science',
}

const CATEGORY_ORDER = ['Other', 'Backend', 'Frontend', 'CLI', 'Data Science']

// Known projects keep the order requested by their owner. Any new repo falls
// to the end of its category and is sorted by activity.
const PROJECT_ORDER = [
  'cl_bot',
  'rottentomatoes-scraper',
  'kaleidolauncher',
  'todoapp-backend',
  'theboysapi',
  'satellitequiz-backend',
  'portfolio',
  'satellitequiz',
  'justping',
  'snake',
  'kinect-vigilance',
  'ds-menu',
  'satellite-work',
]

const LANGUAGE_THEMES = {
  Python: {
    start: '#3776ab',
    end: '#3776ab',
    glowA: 'rgba(55, 118, 171, 0.52)',
    glowB: 'rgba(55, 118, 171, 0.28)',
  },
  JavaScript: {
    start: '#f7df1e',
    end: '#f7df1e',
    glowA: 'rgba(247, 223, 30, 0.5)',
    glowB: 'rgba(247, 223, 30, 0.26)',
  },
  'Jupyter Notebook': {
    start: '#f37626',
    end: '#f37626',
    glowA: 'rgba(243, 118, 38, 0.52)',
    glowB: 'rgba(243, 118, 38, 0.28)',
  },
  CSS: {
    start: '#a855f7',
    end: '#a855f7',
    glowA: 'rgba(168, 85, 247, 0.52)',
    glowB: 'rgba(168, 85, 247, 0.28)',
  },
}

const DEFAULT_LANGUAGE_THEME = {
  start: 'rgba(242, 238, 228, 0.7)',
  end: 'rgba(242, 238, 228, 0.7)',
  glowA: 'rgba(242, 238, 228, 0.24)',
  glowB: 'rgba(242, 238, 228, 0.12)',
}

const PROJECT_INFO = {
  portfolio: {
    title: 'Portfolio',
    description: 'This personal portfolio, built with React and Vite.',
  },
  CL_bot: {
    title: 'CinemaBot',
    description:
      'Telegram bot for managing and distributing movies, series, anime and games across channels.',
  },
  'kinect-vigilance': {
    title: 'Kinect Vigilance',
    description:
      'Kinect V1 vigilance project with a Linux setup and sensor automation.',
  },
  KaleidoLauncher: {
    title: 'Kaleido Launcher',
    description:
      'A modern terminal UI launcher for managing Minecraft profiles.',
  },
  snake: {
    title: 'Snake CLI',
    description:
      'A Python CLI reimplementation of the Unix cat command, built with Typer.',
  },
  'RottenTomatoes-Scraper': {
    title: 'Rotten Tomatoes Scraper',
    description:
      'Async Python scraper for Rotten Tomatoes ratings, reviews and title links.',
  },
  satelliteQuiz: {
    title: 'Satellite Quiz',
    description: 'An interactive satellite-themed quiz built for the web.',
  },
  'satelliteQuiz-Backend': {
    title: 'Satellite Quiz Backend',
    description: 'Python backend powering the Satellite Quiz web app.',
  },
  'DS-Menu': {
    title: 'DS-Menu',
    description:
      'Jupyter Notebook analysis of restaurants and bars across Havana.',
  },
  JustPing: {
    title: 'JustPing',
    description:
      'A small background script that watches an IP or URL and runs a command when it responds.',
  },
  TheBoysAPI: {
    title: 'The Boys API',
    description:
      'A public API serving characters and episodes from The Boys.',
  },
  'todoapp-backend': {
    title: 'ToDo App Backend',
    description:
      'Backend for a simple to-do app with users, authentication and task management.',
  },
  'Satellite-Work': {
    title: 'Satellite Work',
    description:
      'Streamlit dashboard for a satellite data project, with storytelling and distribution views.',
  },
}

const PROJECT_INFO_ES = {
  portfolio: 'Este portafolio personal, creado con React y Vite.',
  CL_bot:
    'Bot de Telegram para gestionar y distribuir películas, series, anime y juegos en canales.',
  'kinect-vigilance':
    'Proyecto de vigilancia con Kinect V1, configuración de Linux y automatización de sensores.',
  KaleidoLauncher:
    'Un lanzador moderno de interfaz de terminal para gestionar perfiles de Minecraft.',
  snake:
    'Reimplementación en CLI de Python del comando Unix cat, creada con Typer.',
  'RottenTomatoes-Scraper':
    'Scraper asíncrono en Python para calificaciones, reseñas y enlaces de títulos de Rotten Tomatoes.',
  satelliteQuiz:
    'Un cuestionario interactivo con temática de satélites creado para la web.',
  'satelliteQuiz-Backend':
    'Backend en Python que impulsa la aplicación web Satellite Quiz.',
  'DS-Menu':
    'Análisis en Jupyter Notebook de restaurantes y bares de La Habana.',
  JustPing:
    'Pequeño script en segundo plano que vigila una IP o URL y ejecuta un comando cuando responde.',
  TheBoysAPI:
    'API pública que sirve personajes y episodios de The Boys.',
  'todoapp-backend':
    'Backend para una aplicación sencilla de tareas con usuarios, autenticación y gestión de tareas.',
  'Satellite-Work':
    'Panel de Streamlit para un proyecto de datos satelitales, con visualizaciones narrativas y de distribución.',
}

const PROJECT_COPY = {
  en: {
    sectionTitle: 'Projects',
    notePrefix: 'Repositories From',
    loading: 'Loading projects from GitHub…',
    error: 'GitHub could not be reached right now.',
    browse: 'Browse the repositories on GitHub',
    empty: 'No public repositories found.',
    fallbackDescription: 'Public repository on GitHub.',
    code: 'Code',
    stars: 'GitHub stars',
    categories: {
      Other: 'Other',
      Backend: 'Backend',
      Frontend: 'Frontend',
      CLI: 'CLI',
      'Data Science': 'Data Science',
    },
    labels: {
      profile: 'Profile',
      fork: 'Fork',
      collab: 'Collab',
    },
  },
  es: {
    sectionTitle: 'Proyectos',
    notePrefix: 'Repositorios de',
    loading: 'Cargando proyectos desde GitHub…',
    error: 'No se pudo conectar con GitHub en este momento.',
    browse: 'Ver los repositorios en GitHub',
    empty: 'No se encontraron repositorios públicos.',
    fallbackDescription: 'Repositorio público en GitHub.',
    code: 'Código',
    stars: 'estrellas de GitHub',
    categories: {
      Other: 'Otros',
      Backend: 'Backend',
      Frontend: 'Frontend',
      CLI: 'CLI',
      'Data Science': 'Ciencia de Datos',
    },
    labels: {
      profile: 'Perfil',
      fork: 'Fork',
      collab: 'Colaboración',
    },
  },
}

const DATE_FORMATS = {
  en: new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }),
  es: new Intl.DateTimeFormat('es', { month: 'short', year: 'numeric' }),
}

function getCategory(repoName) {
  if (PORTFOLIO_REPO_PATTERN.test(repoName)) return 'Frontend'
  return PROJECT_CATEGORIES[repoName] ?? 'Other'
}

function getProjectInfo(name, lang) {
  const info = PROJECT_INFO[name]
  if (!info) return undefined

  return {
    title: info.title,
    description:
      lang === 'es' ? PROJECT_INFO_ES[name] ?? info.description : info.description,
  }
}

function makePortfolioPlaceholder(lang) {
  const info = getProjectInfo('portfolio', lang)

  return {
    id: 'portfolio-placeholder',
    name: 'portfolio',
    title: info.title,
    description: info.description,
    url: PORTFOLIO_REPO_URL,
    language: 'JavaScript',
    stars: null,
    pushedAt: '',
    updated: '',
    category: 'Frontend',
  }
}

function makeSatelliteWorkProject(lang) {
  const info = getProjectInfo('Satellite-Work', lang)

  return {
    id: 'satellite-work',
    name: 'Satellite-Work',
    title: info.title,
    description: info.description,
    url: 'https://github.com/mklaudia06/Satellite-Work',
    language: 'Jupyter Notebook',
    stars: 0,
    pushedAt: '2025-06-23T03:00:54Z',
    updated: formatUpdated('2025-06-23T03:00:54Z', lang),
    category: 'Data Science',
    label: 'collab',
  }
}

function getLanguageStyle(language) {
  const theme = LANGUAGE_THEMES[language] ?? DEFAULT_LANGUAGE_THEME

  return {
    '--lang-start': theme.start,
    '--lang-end': theme.end,
    '--lang-glow-a': theme.glowA,
    '--lang-glow-b': theme.glowB,
  }
}

function categoryId(category) {
  return `project-group-${category.toLowerCase().replace(/\s+/g, '-')}`
}

function formatRepoName(name) {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function formatUpdated(value, lang) {
  const date = new Date(value)
  const formatter = DATE_FORMATS[lang] ?? DATE_FORMATS.en
  return Number.isNaN(date.getTime()) ? '' : formatter.format(date)
}

function normalizeRepo(repo, lang, copy) {
  const isPortfolio = PORTFOLIO_REPO_PATTERN.test(repo.name)
  const info =
    getProjectInfo(repo.name, lang) ??
    (isPortfolio ? getProjectInfo('portfolio', lang) : undefined)
  const isCinemaBot =
    repo.name === 'CL_bot' || repo.name.toLowerCase() === 'cinemabot'

  return {
    id: repo.id,
    name: repo.name,
    title: info?.title ?? (isCinemaBot ? 'CinemaBot' : formatRepoName(repo.name)),
    description:
      info?.description ?? repo.description ?? copy.fallbackDescription,
    url: repo.html_url,
    language: repo.language ?? (isPortfolio ? 'JavaScript' : null),
    stars: repo.stargazers_count ?? 0,
    pushedAt: repo.pushed_at ?? repo.updated_at,
    updated: formatUpdated(repo.pushed_at ?? repo.updated_at, lang),
    category: getCategory(repo.name),
    label:
      repo.name === GITHUB_USERNAME ? 'profile' : repo.fork ? 'fork' : '',
  }
}

function projectRank(project) {
  const index = PROJECT_ORDER.indexOf(project.name.toLowerCase())
  return index === -1 ? Number.MAX_SAFE_INTEGER : index
}

function sortProjects(a, b) {
  const rank = projectRank(a) - projectRank(b)
  if (rank !== 0) return rank
  return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime()
}

function groupProjects(projects) {
  return CATEGORY_ORDER.map((category) => ({
    category,
    projects: projects.filter((project) => project.category === category),
  })).filter((group) => group.projects.length > 0)
}

async function fetchAllRepos(signal) {
  const repos = []
  let page = 1

  while (true) {
    const response = await fetch(`${GITHUB_REPOS_URL}&page=${page}`, {
      signal,
      cache: 'no-store',
      headers: { Accept: 'application/vnd.github+json' },
    })

    if (!response.ok) {
      throw new Error(`GitHub API responded with ${response.status}`)
    }

    const batch = await response.json()
    if (!Array.isArray(batch) || batch.length === 0) break

    repos.push(...batch)
    if (batch.length < 100) break
    page += 1
  }

  return repos
}

function useGitHubProjects(lang, copy) {
  const [state, setState] = useState({ status: 'loading', projects: [] })

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const repos = await fetchAllRepos(controller.signal)
        const hasPortfolio = repos.some((repo) =>
          PORTFOLIO_REPO_PATTERN.test(repo.name),
        )
        const hasSatelliteWork = repos.some(
          (repo) => repo.name.toLowerCase() === 'satellite-work',
        )
        const repoProjects = repos
          .filter((repo) => !DISCARDED_REPOS.has(repo.name.toLowerCase()))
          .map((repo) => normalizeRepo(repo, lang, copy))
        const projects = [
          ...(hasPortfolio ? [] : [makePortfolioPlaceholder(lang)]),
          ...(hasSatelliteWork ? [] : [makeSatelliteWorkProject(lang)]),
          ...repoProjects,
        ].sort(sortProjects)

        setState({ status: 'ready', projects })
      } catch (error) {
        if (error.name === 'AbortError') return
        setState({ status: 'error', projects: [] })
      }
    }

    load()

    return () => controller.abort()
  }, [lang, copy])

  return state
}

function ProjectCard({ project, copy }) {
  return (
    <article
      className="project-card"
      style={getLanguageStyle(project.language)}
    >
      <div className="project-card-head">
        <h4>
          {project.url ? (
            <a
              className="project-title-link"
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h4>
      </div>

      <p className="project-description">{project.description}</p>

      <div className="project-meta">
        <span className="project-language">
          <span className="project-language-dot" aria-hidden="true" />
          {project.language ?? copy.code}
        </span>
        {project.stars != null && (
          <span aria-label={`${project.stars} ${copy.stars}`}>
            <span aria-hidden="true">★</span> {project.stars}
          </span>
        )}
        {project.updated && <span>{project.updated}</span>}
        {project.label && (
          <span className="project-label">
            {copy.labels[project.label] ?? project.label}
          </span>
        )}
      </div>
    </article>
  )
}

function Projects({ lang = 'en' }) {
  const copy = PROJECT_COPY[lang] ?? PROJECT_COPY.en
  const { status, projects } = useGitHubProjects(lang, copy)
  const groups = groupProjects(projects)

  return (
    <section
      className="projects"
      id="projects"
      aria-labelledby="projects-title"
      aria-busy={status === 'loading'}
    >
      <SectionHeader id="projects-title">{copy.sectionTitle}</SectionHeader>
      <p className="projects-note">
        {copy.notePrefix}{' '}
        <a
          href="https://github.com/Tnoob-dev?tab=repositories"
          target="_blank"
          rel="noreferrer"
        >
          Tnoob-dev
        </a>
      </p>

      {status === 'loading' && (
        <p className="projects-status" role="status">
          {copy.loading}
        </p>
      )}

      {status === 'error' && (
        <p className="projects-status" role="status">
          {copy.error}{' '}
          <a
            href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
          >
            {copy.browse}
          </a>
          .
        </p>
      )}

      {status === 'ready' && projects.length === 0 && (
        <p className="projects-status" role="status">
          {copy.empty}
        </p>
      )}

      {status === 'ready' && projects.length > 0 && (
        <div className="project-groups">
          {groups.map((group) => (
            <section
              className="project-group"
              key={group.category}
              aria-labelledby={categoryId(group.category)}
            >
              <div className="project-group-head">
                <h3
                  className="project-group-title"
                  id={categoryId(group.category)}
                >
                  {copy.categories[group.category] ?? group.category}
                </h3>
                <span className="project-group-rule" aria-hidden="true" />
                <span className="project-group-count">
                  {String(group.projects.length).padStart(2, '0')}
                </span>
              </div>
              <div className="projects-grid">
                {group.projects.map((project) => (
                  <ProjectCard
                    key={project.id ?? project.name}
                    project={project}
                    copy={copy}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </section>
  )
}

export default Projects
