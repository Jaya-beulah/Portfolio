import { useState } from 'react';
import RevealSection from './RevealSection';
import SectionHeader from './SectionHeader';
import { heroData } from '../data/portfolioData';

export default function ResumeReader({ isLight }) {
  const [viewMode, setViewMode] = useState('page1');

  const tabs = [
    { id: 'page1', label: 'Page 1', icon: 'far fa-file-image' },
    { id: 'page2', label: 'Page 2', icon: 'far fa-file-image' },
    { id: 'dual', label: 'Both Pages', icon: 'fas fa-columns' },
  ];

  return (
    <RevealSection id="resume" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 md:py-20">
      <SectionHeader
        title="Official Resume"
        subtitle="View high-resolution resume pages or download the official PDF document"
      />

      <div className="max-w-4xl mx-auto rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] overflow-hidden shadow-xl">
        {/* Mac Window Header */}
        <div
          className={`px-4 sm:px-6 py-3.5 flex items-center justify-between border-b border-[var(--border)] ${
            isLight ? 'bg-slate-100' : 'bg-[#090C15]/90'
          }`}
        >
          <div className="hidden sm:flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
            <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
            <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
          </div>

          <div className="text-xs sm:text-sm font-medium text-[var(--text)] flex items-center gap-2">
            <i className="fas fa-file-pdf text-[var(--primary)]" />
            <span>{heroData.resumeDownloadName}</span>
          </div>

          <a
            href={heroData.resumePdf}
            download={heroData.resumeDownloadName}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[var(--border)] bg-[var(--bg)]/50 text-[var(--text)] hover:bg-gradient-to-r hover:from-[#D4AF37] hover:to-[#F5C76E] hover:text-[#090C15] transition-all"
          >
            <i className="fas fa-download" />
            <span className="hidden sm:inline">Download PDF</span>
            <span className="sm:hidden">PDF</span>
          </a>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-8 flex flex-col items-center gap-6">
          {/* Segmented Tab Bar */}
          <div className="grid grid-cols-3 sm:inline-flex gap-1.5 p-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)]/60 w-full sm:w-auto">
            {tabs.map((tab) => {
              const active = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setViewMode(tab.id)}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#F5C76E] text-[#090C15] shadow-md'
                      : 'text-[var(--paragraph)] hover:text-[var(--text)]'
                  }`}
                >
                  <i className={tab.icon} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Viewport */}
          <div
            className={`w-full rounded-2xl border border-[var(--border)] p-3 sm:p-5 ${
              isLight ? 'bg-slate-100' : 'bg-[#090C15]'
            } ${
              viewMode === 'dual'
                ? 'grid grid-cols-1 md:grid-cols-2 gap-4'
                : 'max-w-3xl mx-auto'
            }`}
          >
            {(viewMode === 'page1' || viewMode === 'dual') && (
              <div className="flex flex-col items-center gap-2.5">
                <div className="w-full rounded-xl overflow-hidden border border-[var(--border)] shadow-lg">
                  <img
                    src="assets/Resume_page1.png"
                    alt="Jaya Beulah J Resume Page 1"
                    className="w-full h-auto block"
                  />
                </div>
                <span className="text-xs font-medium text-[var(--paragraph)]">
                  Page 1 of 2
                </span>
              </div>
            )}

            {(viewMode === 'page2' || viewMode === 'dual') && (
              <div className="flex flex-col items-center gap-2.5">
                <div className="w-full rounded-xl overflow-hidden border border-[var(--border)] shadow-lg">
                  <img
                    src="assets/Resume_page2.png"
                    alt="Jaya Beulah J Resume Page 2"
                    className="w-full h-auto block"
                  />
                </div>
                <span className="text-xs font-medium text-[var(--paragraph)]">
                  Page 2 of 2
                </span>
              </div>
            )}
          </div>

          {/* Actions Hub */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
            <a
              href={heroData.resumePdf}
              download={heroData.resumeDownloadName}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold bg-gradient-to-r from-[#D4AF37] to-[#F5C76E] text-[#090C15] shadow-lg shadow-[#D4AF37]/25 hover:-translate-y-0.5 transition-transform"
            >
              <i className="fas fa-download" /> Download Official PDF Resume
            </a>
            <a
              href={heroData.resumePdf}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold border border-[var(--border)] bg-[var(--bg)]/50 text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <i className="fas fa-external-link-alt" /> Open PDF in New Tab
            </a>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
