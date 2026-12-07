import RevealSection from './RevealSection';
import SectionHeader from './SectionHeader';
import { certificationsData } from '../data/portfolioData';

export default function Certifications() {
  return (
    <RevealSection
      id="certifications"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 md:py-20"
    >
      <SectionHeader
        title="Certifications"
        subtitle="Continuous learning and professional credentials"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 max-w-4xl mx-auto">
        {certificationsData.map((cert) => (
          <div
            key={cert.course}
            className="rounded-2xl sm:rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-5 sm:p-7 text-center flex flex-col items-center justify-between hover:border-[var(--secondary)]/60 transition-colors"
          >
            <div>
              <span
                className={`inline-block px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-3.5 border ${
                  cert.elite
                    ? 'bg-[var(--primary)]/15 text-[var(--primary)] border-[var(--primary)]/40'
                    : 'bg-[var(--accent)]/10 text-[var(--accent)] border-[var(--accent)]/30'
                }`}
              >
                {cert.badge}
              </span>

              <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto rounded-full bg-gradient-to-br from-[#A855F7] to-[#38BDF8] text-[#090C15] flex items-center justify-center text-xl sm:text-2xl mb-3.5">
                <i className={cert.icon} />
              </div>

              <h3 className="text-base sm:text-xl font-bold text-[var(--text)]">
                {cert.title}
              </h3>
              <span className="block mt-1 text-xs sm:text-sm font-semibold text-[var(--primary)]">
                {cert.course}
              </span>

              <p className="mt-2.5 text-xs sm:text-sm text-[var(--paragraph)] leading-relaxed">
                {cert.description}
              </p>
            </div>

            <a
              href={cert.pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--accent)] hover:translate-x-1 transition-transform"
            >
              View Certificate <i className="fas fa-arrow-right" />
            </a>
          </div>
        ))}
      </div>
    </RevealSection>
  );
}
