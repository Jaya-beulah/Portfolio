export default function SectionHeader({ title, subtitle }) {
  return (
    <div className="text-center mb-7 sm:mb-10">
      <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text)]">
        {title}
      </h2>
      <div className="mx-auto mt-2.5 h-1 w-14 sm:w-16 rounded-full bg-gradient-to-r from-[var(--primary)] via-[var(--secondary)] to-[var(--accent)]" />
      {subtitle && (
        <p className="mt-2.5 text-xs sm:text-base text-[var(--paragraph)] max-w-2xl mx-auto px-2">
          {subtitle}
        </p>
      )}
    </div>
  );
}
