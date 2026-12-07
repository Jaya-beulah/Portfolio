import RevealSection from './RevealSection';
import SectionHeader from './SectionHeader';
import { projectsData } from '../data/portfolioData';

export default function Projects() {
  return (
    <RevealSection
      id="projects"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 md:py-20"
    >
      <SectionHeader
        title="Technical Projects"
        subtitle="Showcasing capstone AI research, hackathon solutions, and industry engineering projects"
      />

      {/* Uniform-width cards centered cleanly on every row (3 top + 2 centered bottom on desktop, 2+2+1 centered on tablet, 1-col on mobile) */}
      <div className="flex flex-wrap justify-center gap-5">
        {projectsData.map((project) => (
          <article
            key={project.title}
            className="w-full md:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] max-w-[420px] min-w-0 rounded-2xl sm:rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-5 sm:p-6 flex flex-col hover:border-[var(--primary)]/50 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="min-w-0 flex-1">
              <span className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                {project.category}
              </span>

              <h3 className="mt-1.5 text-base sm:text-lg font-bold text-[var(--text)] leading-snug break-words">
                {project.title}
              </h3>

              <p className="mt-2.5 text-xs sm:text-sm text-[var(--paragraph)] leading-relaxed">
                {project.description}
              </p>

              {project.highlights && project.highlights.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-[var(--paragraph)]"
                    >
                      <i className="fas fa-check-circle text-[var(--primary)] mt-0.5 shrink-0 text-[11px]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap bg-[var(--accent)]/10 border border-[var(--accent)]/25 text-[var(--accent)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3.5 border-t border-[var(--border)] flex flex-wrap gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 min-w-[115px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#D4AF37] to-[#F5C76E] text-[#090C15] hover:opacity-95 transition-opacity"
                >
                  <i className="fas fa-external-link-alt text-xs" />
                  {project.liveLabel || 'Live Site'}
                </a>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-w-[115px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border border-[var(--border)] bg-[var(--bg)]/50 text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
              >
                <i className="fab fa-github" />
                {project.liveUrl ? 'GitHub' : 'GitHub Repository'}
              </a>
            </div>
          </article>
        ))}
      </div>
    </RevealSection>
  );
}
