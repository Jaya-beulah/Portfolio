import { useState } from 'react';
import RevealSection from './RevealSection';
import SectionHeader from './SectionHeader';
import { skillFilters, skillsData } from '../data/portfolioData';

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredSkills =
    activeFilter === 'all'
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeFilter);

  return (
    <RevealSection id="skills" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 md:py-20">
      <SectionHeader
        title="Technical & Professional Skills"
        subtitle="Interactive breakdown of technologies, frameworks, and leadership competencies"
      />

      {/* Filter Tabs */}
      <div className="flex items-center md:justify-center gap-2.5 overflow-x-auto no-scrollbar pb-3 mb-8">
        {skillFilters.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#F5C76E] text-[#090C15] border-transparent shadow-md shadow-[#D4AF37]/25'
                  : 'bg-[var(--card-bg)] border-[var(--border)] text-[var(--paragraph)] hover:border-[var(--primary)]/50 hover:text-[var(--text)]'
              }`}
            >
              <i className={filter.icon} />
              <span>{filter.label}</span>
            </button>
          );
        })}
      </div>

      {/* Bento Tech Tiles Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
        {filteredSkills.map((skill) => (
          <div
            key={skill.name}
            className="rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-3.5 sm:p-4 flex items-center gap-3 hover:border-[var(--primary)]/50 hover:-translate-y-0.5 transition-all duration-200"
          >
            <div
              className="w-12 h-12 shrink-0 rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 flex items-center justify-center text-xl"
              style={{ color: skill.iconColor }}
            >
              <i className={skill.icon} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-sm sm:text-base font-semibold text-[var(--text)] truncate">
                {skill.name}
              </h3>
              <p className="text-xs text-[var(--paragraph)] mt-0.5 leading-snug">
                {skill.subtitle}
              </p>
            </div>

            <span className="shrink-0 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/25">
              {skill.domain}
            </span>
          </div>
        ))}
      </div>
    </RevealSection>
  );
}
