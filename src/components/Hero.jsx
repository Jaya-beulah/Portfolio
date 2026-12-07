import { useEffect, useState } from 'react';
import { heroData, socialLinks, typingRoles } from '../data/portfolioData';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = typingRoles[roleIndex];
    let timeout;

    if (!isDeleting && charIndex < currentRole.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 70);
    } else if (!isDeleting && charIndex === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 45);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % typingRoles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  const displayedText = typingRoles[roleIndex].slice(0, charIndex);

  return (
    <section
      id="home"
      className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-20 pb-8 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-16 lg:min-h-[calc(100vh-40px)] flex flex-col-reverse lg:flex-row items-center justify-between gap-6 lg:gap-12"
    >
      {/* Left Content */}
      <div className="w-full lg:w-3/5 text-center lg:text-left">
        <h4 className="text-sm sm:text-base font-medium text-[var(--primary)] mb-2">
          {heroData.greeting}
        </h4>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--text)] leading-tight">
          {heroData.firstName}{' '}
          <span className="bg-gradient-to-r from-[#D4AF37] via-[#F5C76E] to-[#A855F7] bg-clip-text text-transparent">
            {heroData.lastName}
          </span>
        </h1>

        <h2 className="mt-3 text-lg sm:text-2xl font-semibold text-[var(--accent)] min-h-[2rem]">
          <span>{displayedText}</span>
          <span className="inline-block w-0.5 h-5 sm:h-6 bg-[var(--primary)] ml-1 align-middle animate-pulse" />
        </h2>

        <p className="mt-4 text-sm sm:text-base text-[var(--paragraph)] max-w-xl mx-auto lg:mx-0 leading-relaxed">
          {heroData.summary}
        </p>

        {/* Tech Tags */}
        <div className="mt-5 flex flex-wrap justify-center lg:justify-start gap-2">
          {heroData.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-[var(--border)] bg-[var(--card-bg)] text-[var(--text)] hover:border-[var(--primary)]/50 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="mt-7 flex flex-wrap justify-center lg:justify-start gap-3">
          <a
            href="#projects"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-sm bg-gradient-to-r from-[#D4AF37] to-[#F5C76E] text-[#090C15] shadow-lg shadow-[#D4AF37]/25 hover:-translate-y-0.5 transition-transform"
          >
            View Projects
          </a>
          <a
            href={heroData.resumePdf}
            download={heroData.resumeDownloadName}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-sm border border-[var(--border)] bg-[var(--card-bg)] text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
          >
            <i className="fas fa-download" /> Download Resume
          </a>
        </div>

        {/* Social Icons */}
        <div className="mt-6 flex items-center justify-center lg:justify-start gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target={social.url.startsWith('http') ? '_blank' : undefined}
              rel={social.url.startsWith('http') ? 'noreferrer' : undefined}
              title={social.name}
              aria-label={social.name}
              className="w-10 h-10 rounded-full flex items-center justify-center border border-[var(--border)] bg-[var(--card-bg)] text-[var(--primary)] hover:bg-gradient-to-r hover:from-[#D4AF37] hover:to-[#F5C76E] hover:text-[#090C15] transition-all"
            >
              <i className={social.icon} />
            </a>
          ))}
        </div>

        {/* Quick Info Bento Stats */}
        <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto lg:mx-0">
          {heroData.quickStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] px-3 py-3 text-center"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--primary)]">
                {stat.value}
              </h3>
              <span className="text-xs text-[var(--paragraph)] font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Profile Image */}
      <div className="flex justify-center lg:w-2/5">
        <div className="w-36 h-36 sm:w-52 sm:h-52 lg:w-80 lg:h-96 rounded-full lg:rounded-3xl p-1 bg-gradient-to-br from-[#D4AF37] via-[#A855F7] to-[#38BDF8] shadow-2xl shadow-[#D4AF37]/20">
          <div className="w-full h-full rounded-full lg:rounded-[22px] overflow-hidden bg-[var(--bg2)]">
            <img
              src={heroData.profileImage}
              alt="Jaya Beulah J"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
