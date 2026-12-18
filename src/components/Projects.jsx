const projects = [
  {
    title: 'Placement Portal Application',
    category: 'Full-Stack',
    description:
      'Role-based campus recruitment system with dedicated dashboards, job drives, and application workflows for Admin, Companies, and Students.',
    tech: ['Vue.js', 'Flask', 'SQLAlchemy', 'Redis', 'Celery'],
    github: 'https://github.com/kajalpandey0101/Placement_Portal_Application_V2.git',
    live: '',
  },
  {
    title: 'Confessify',
    category: 'Community App',
    description:
      'Women-focused, privacy-conscious community and confession platform built with a clean post-based feed and normalized relational database.',
    tech: ['Python', 'SQLAlchemy', 'PostgreSQL', 'JavaScript'],
    github: 'https://github.com/kajalpandey0101/Confessify.git',
    live: '',
  },
  {
    title: 'Prepy',
    category: 'Interview Platform',
    description:
      'Human-to-human mock interview platform featuring Admin, Interviewer, and Interviewee roles with structured scheduling and feedback.',
    tech: ['Django', 'DRF', 'Vue.js', 'PostgreSQL', 'Tailwind CSS'],
    github: 'https://github.com/kajalpandey0101',
    live: '',
  },
  {
    title: 'AI Coach',
    category: 'AI Application',
    description:
      'AI-powered interactive coaching assistant designed to guide learners with personalized feedback, practice prompts, and progress tracking.',
    tech: ['javascript','python','HTML',],
    github: 'https://github.com/kajalpandey0101/AI-coach.git',
    live: '',
  },
]

const GitHubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const ArrowUpRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 17L17 7M7 7h10v10"
    />
  </svg>
)

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-white bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] py-20 text-[#1c1411] [background-size:20px_20px]"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            
            <h2 className="mt-2 text-4xl font-bold tracking-tight text-[#0d0d0d] sm:text-5xl">
              Projects
            </h2>
          </div>

          <a
            href="https://github.com/kajalpandey0101"
            target="_blank"
            rel="noreferrer"
            className="group/link inline-flex items-center gap-1.5 rounded-full border border-[#0d0d0d] bg-[#0d0d0d] px-4 py-2 font-mono text-xs font-medium text-white transition-all hover:border-[#db7730] hover:bg-[#db7730]"
          >
            <GitHubIcon />
            <span>github.com/kajalpandey0101</span>
            <ArrowUpRightIcon />
          </a>
        </div>

        {/* 2x2 Dark Developer Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#0f0f0f] p-7 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#db7730]"
            >
              <div>
                {/* Category Badge */}
                <span className="inline-block rounded-md border border-[#db7730]/30 bg-[#db7730]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#db7730]">
                  {project.category}
                </span>

                {/* Title & Description */}
                <h3 className="mt-4 text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-[#db7730]">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1 font-mono text-xs text-zinc-300 transition-colors group-hover:border-[#db7730]/40 group-hover:text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="mt-8 flex items-center gap-3 border-t border-zinc-800/90 pt-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group/link inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 font-mono text-xs font-medium text-white transition-all hover:border-[#db7730] hover:text-[#db7730]"
                >
                  <GitHubIcon />
                  <span>Source Code</span>
                  <ArrowUpRightIcon />
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="group/link inline-flex items-center gap-1.5 rounded-lg bg-[#db7730] px-3.5 py-2 font-mono text-xs font-semibold text-white transition-all hover:bg-[#c56623]"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRightIcon />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}