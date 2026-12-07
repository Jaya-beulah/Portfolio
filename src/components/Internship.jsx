import RevealSection from './RevealSection';
import SectionHeader from './SectionHeader';
import { internshipData } from '../data/portfolioData';

export default function Internship() {
  return (
    <RevealSection id="internship" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 md:py-20">
      <SectionHeader
        title="Internship Experience"
        subtitle="Hands-on Professional Industry Experience"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {internshipData.map((item) => (
          <div
            key={item.company}
            className="rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-6 sm:p-7 hover:border-[var(--primary)]/50 transition-colors flex flex-col gap-5"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 to-[#A855F7]/20 border border-[var(--primary)]/30 flex items-center justify-center text-[var(--primary)] text-xl">
                <i className={item.icon} />
              </div>
              <div className="min-w-0 flex-1">
                <span className="inline-block px-3 py-0.5 rounded-full text-xs font-semibold bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/25 mb-2">
                  {item.period}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[var(--text)]">
                  {item.role}
                </h3>
                <h4 className="text-sm font-medium text-[var(--primary)]">
                  {item.company}
                </h4>
              </div>
            </div>

            <ul className="space-y-2.5 text-sm text-[var(--paragraph)]">
              {item.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                  <i className="fas fa-angle-right text-[var(--primary)] mt-1 shrink-0" />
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
