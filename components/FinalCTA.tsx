import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function FinalCTA() {
  return (
    <section id="final-cta" className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1800&auto=format&fit=crop"
          alt="Family gathered closely, mid-laugh, warm evening light"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-ink/20" />
      </div>

      <div className="relative mx-auto max-w-content px-6 md:px-10 text-center">
        <Reveal>
          <h2 className="font-display text-paper text-[34px] sm:text-[44px] md:text-[52px] leading-[1.15] max-w-[720px] mx-auto">
            Start with the moment you almost let go of.
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-6 text-[16px] leading-[1.7] text-paper/80 max-w-[440px] mx-auto">
            It takes less time to save than it will to explain, years from
            now, why you didn't.
          </p>
        </Reveal>
        <Reveal delay={200}>
          <a
            href="#"
            className="group mt-10 inline-flex items-center gap-2.5 rounded-full bg-paper px-7 py-4 text-[15px] text-ink hover:bg-ember hover:text-paper transition-colors duration-300"
          >
            Start remembering
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
