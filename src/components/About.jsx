import RevealSection from './RevealSection';
import SectionHeader from './SectionHeader';
import { aboutData } from '../data/portfolioData';

export default function About() {
  return (
    <RevealSection id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 md:py-20">
      <SectionHeader title="About Me" subtitle="Get to know me" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-6 sm:p-8 shadow-sm">
          <h3 className="text-xl sm:text-2xl font-bold text-[var(--primary)] mb-4">
            Who Am I?
          </h3>
          <div className="space-y-4 text-sm sm:text-base text-[var(--paragraph)] leading-relaxed">
            {aboutData.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-6 sm:p-8 shadow-sm flex items-center">
          <div className="grid grid-cols-2 gap-4 w-full">
            {aboutData.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg2)]/60 p-5 text-center hover:border-[var(--primary)]/50 transition-colors"
              >
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--primary)]">
                  {stat.value}
                </h2>
                <span className="mt-1 block text-xs sm:text-sm font-medium text-[var(--paragraph)]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
