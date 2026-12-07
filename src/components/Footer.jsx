import { socialLinks } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg2)]/80 pt-12 pb-28 md:pb-12 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-[var(--text)]">Jaya Beulah J</h2>
        <p className="mt-2 text-sm text-[var(--paragraph)] max-w-md mx-auto">
          Thank you for visiting my portfolio. Let&apos;s connect and create something meaningful.
        </p>

        <div className="mt-6 flex items-center justify-center gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target={social.url.startsWith('http') ? '_blank' : undefined}
              rel={social.url.startsWith('http') ? 'noreferrer' : undefined}
              aria-label={social.name}
              className="w-10 h-10 rounded-full flex items-center justify-center border border-[var(--border)] bg-[var(--card-bg)] text-[var(--primary)] hover:bg-gradient-to-r hover:from-[#D4AF37] hover:to-[#F5C76E] hover:text-[#090C15] transition-all"
            >
              <i className={social.icon} />
            </a>
          ))}
        </div>

        <p className="mt-6 text-xs text-[var(--paragraph)]">
          © {year} Jaya Beulah J. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
