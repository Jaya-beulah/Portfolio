export default function ScrollToTop({ visible }) {
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-40 w-11 h-11 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5C76E] text-[#090C15] shadow-lg shadow-[#D4AF37]/30 flex items-center justify-center hover:-translate-y-1 transition-transform cursor-pointer"
    >
      <i className="fas fa-arrow-up" />
    </button>
  );
}
