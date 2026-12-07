import { mobileDockLinks } from '../data/portfolioData';

export default function MobileBottomNav({ activeSection, isLight }) {
  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className={`md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[440px] z-50 flex items-center justify-around px-1.5 py-2 rounded-2xl border shadow-2xl ${
        isLight
          ? 'bg-white/95 border-slate-200 shadow-slate-900/10'
          : 'bg-[#0C101C]/95 border-white/15 shadow-black/60'
      }`}
    >
      {mobileDockLinks.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`flex flex-col items-center justify-center gap-0.5 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold min-w-[56px] transition-all duration-200 ${
              isActive
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#F5C76E] text-[#090C15] shadow-md -translate-y-0.5'
                : 'text-[var(--paragraph)] hover:text-[var(--text)]'
            }`}
          >
            <i className={`${item.icon} text-base`} />
            <span>{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
