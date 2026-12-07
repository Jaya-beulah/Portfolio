import RevealSection from './RevealSection';
import SectionHeader from './SectionHeader';
import { contactInfo, socialLinks } from '../data/portfolioData';

export default function Contact() {
  const connectCards = socialLinks.filter((s) => s.name !== 'Email');

  return (
    <RevealSection id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 md:py-20">
      <SectionHeader
        title="Get In Touch"
        subtitle="Let's build something amazing together. Feel free to connect with me through social media or reach out directly."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {/* Contact Info */}
        <div className="space-y-4">
          {contactInfo.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-5 flex items-center gap-4 hover:border-[var(--primary)]/50 transition-colors"
            >
              <div className="w-12 h-12 shrink-0 rounded-xl bg-[var(--primary)]/15 text-[var(--primary)] flex items-center justify-center text-lg">
                <i className={item.icon} />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--paragraph)]">
                  {item.label}
                </h4>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-sm sm:text-base font-semibold text-[var(--text)] hover:text-[var(--primary)] break-all transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-sm sm:text-base font-semibold text-[var(--text)]">
                    {item.value}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Social Cards */}
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-5 sm:p-6 flex flex-col justify-center gap-3.5">
          {connectCards.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/50 p-4 flex items-center gap-4 hover:border-[var(--primary)]/50 hover:translate-x-1 transition-all"
            >
              <div className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-[#D4AF37]/20 to-[#A855F7]/20 text-[var(--primary)] flex items-center justify-center text-xl">
                <i className={social.icon} />
              </div>
              <div className="flex-1">
                <h4 className="text-sm sm:text-base font-bold text-[var(--text)]">
                  {social.name}
                </h4>
                <span className="text-xs text-[var(--paragraph)]">
                  {social.subtitle}
                </span>
              </div>
              <i className="fas fa-arrow-right text-xs text-[var(--paragraph)]" />
            </a>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
