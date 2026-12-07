import RevealSection from './RevealSection';
import SectionHeader from './SectionHeader';
import { educationData } from '../data/portfolioData';

export default function Education() {
  return (
    <RevealSection id="education" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 md:py-20">
      <SectionHeader title="Education" subtitle="My Academic Journey" />

      <div className="relative max-w-4xl mx-auto pl-6 sm:pl-8 border-l-2 border-[var(--primary)]/40 space-y-8">
        {educationData.map((item) => (
          <div key={item.degree} className="relative">
            <span className="absolute -left-[33px] sm:-left-[41px] top-6 w-4 h-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5C76E] ring-4 ring-[var(--bg)]" />

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-5 sm:p-7 hover:border-[var(--primary)]/50 transition-colors">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[var(--primary)]/15 text-[var(--primary)] mb-3">
                {item.period}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-[var(--text)]">
                {item.degree}
              </h3>
              <h4 className="text-sm font-medium text-[var(--accent)] mt-1">
                {item.institution}
              </h4>
              <p className="mt-3 text-sm text-[var(--paragraph)] leading-relaxed">
                {item.description}
              </p>

              {item.coursework.length > 0 && (
                <div className="mt-4 pt-4 border-t border-[var(--border)]">
                  <h5 className="text-xs font-semibold uppercase tracking-wider text-[var(--text)] mb-2.5">
                    Key Coursework:
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {item.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1 rounded-full text-xs font-medium border border-[var(--border)] bg-[var(--bg)]/50 text-[var(--paragraph)]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </RevealSection>
  );
}
