import RevealSection from './RevealSection';
import SectionHeader from './SectionHeader';
import { leadershipData } from '../data/portfolioData';

export default function Leadership() {
  return (
    <RevealSection id="leadership" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 md:py-20">
      <SectionHeader
        title="Leadership & Campus Involvement"
        subtitle="Student Leadership & Community Initiatives"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {leadershipData.map((item) => (
          <div
            key={item.role}
            className="rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-6 sm:p-7 hover:border-[var(--primary)]/50 transition-colors"
          >
            <div className="flex items-start gap-4 mb-5">
              <div className="w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-[#A855F7]/20 to-[#38BDF8]/20 border border-[var(--secondary)]/30 flex items-center justify-center text-[var(--secondary)] text-xl">
                <i className={item.icon} />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[var(--text)]">
                  {item.role}
                </h3>
                <h4 className="text-sm font-medium text-[var(--primary)]">
                  {item.org}
                </h4>
                <span className="inline-block mt-1 text-xs font-medium text-[var(--paragraph)]">
                  {item.period}
                </span>
              </div>
            </div>

            <ul className="space-y-2.5 text-sm text-[var(--paragraph)]">
              {item.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                  <i className="fas fa-check-circle text-[var(--primary)] mt-1 shrink-0 text-xs" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </RevealSection>
  );
}
