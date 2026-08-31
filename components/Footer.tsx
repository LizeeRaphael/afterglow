export default function Footer() {
  return (
    <footer className="border-t border-ink/[0.08] py-14">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div>
            <p className="font-display text-[19px] text-ink">Afterglow</p>
            <p className="mt-3 text-[14px] leading-[1.6] text-ink-soft max-w-[280px]">
              For the moments that don't fit in a camera roll.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-3 text-[14px] text-ink-soft">
            <a href="#moments" className="hover:text-ink transition-colors">
              Moments
            </a>
            <a
              href="#how-it-works"
              className="hover:text-ink transition-colors"
            >
              How it works
            </a>
            <a href="#about" className="hover:text-ink transition-colors">
              About
            </a>
            <a href="#" className="hover:text-ink transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-ink transition-colors">
              Contact
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse md:flex-row items-start md:items-center justify-between gap-4 border-t border-ink/[0.08] pt-6">
          <p className="text-[12.5px] text-ink-soft/70">
            © 2026 Afterglow. Made for the stories worth keeping.
          </p>
        </div>
      </div>
    </footer>
  );
}
