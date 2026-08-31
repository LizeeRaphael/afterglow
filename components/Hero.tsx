import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-[150px] md:pt-[190px] pb-20 md:pb-28 overflow-hidden">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10 md:gap-8 items-center">
          {/* Text column */}
          <div className="md:col-span-6 lg:col-span-6">
            <h1 className="font-display text-ink text-[42px] leading-[1.08] sm:text-[54px] sm:leading-[1.06] lg:text-[64px] lg:leading-[1.04] tracking-[-0.01em]">
              <span className="block overflow-hidden">
                <span className="rise-in block" style={{ animationDelay: "0.05s" }}>
                  Some moments
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="rise-in block" style={{ animationDelay: "0.18s" }}>
                  deserve more than
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  className="rise-in block italic text-ember"
                  style={{ animationDelay: "0.31s" }}
                >
                  a camera roll.
                </span>
              </span>
            </h1>

            <p
              className="rise-in mt-7 max-w-[420px] text-[17px] leading-[1.65] text-ink-soft"
              style={{ animationDelay: "0.5s" }}
            >
              Afterglow helps you collect the people, places, words and
              little moments you never want to forget.
            </p>

            <div
              className="rise-in mt-9 flex items-center gap-5"
              style={{ animationDelay: "0.62s" }}
            >
              <a
                href="#final-cta"
                className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-[15px] text-paper hover:bg-ember transition-colors duration-300"
              >
                Start remembering
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <a
                href="#moments"
                className="text-[15px] text-ink-soft hover:text-ink border-b border-ink/20 hover:border-ink pb-0.5 transition-colors duration-300"
              >
                See how it feels
              </a>
            </div>
          </div>

          {/* Image column */}
          <div className="md:col-span-6 lg:col-span-6 relative">
            <div
              className="rise-in relative rounded-[6px] overflow-hidden aspect-[4/5] md:aspect-[3/4] shadow-[0_40px_80px_-30px_rgba(34,29,24,0.35)]"
              style={{ animationDelay: "0.25s" }}
            >
              <img
                src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1400&auto=format&fit=crop"
                alt="A grandmother laughing mid-story at a kitchen table, sunlight across her face"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
            </div>

            {/* Floating human-detail note */}
            <div
              className="rise-in absolute -bottom-8 -left-6 sm:-left-10 w-[240px] sm:w-[260px] rounded-[4px] bg-paper/80 backdrop-blur-md border border-ink/[0.08] shadow-[0_20px_45px_-15px_rgba(34,29,24,0.25)] px-5 py-4"
              style={{ animationDelay: "0.85s" }}
            >
              <p className="text-[11.5px] text-ink-soft/80 tracking-wide">
                Sunday, 7:42 PM
              </p>
              <p className="mt-2 font-display text-[15px] leading-[1.5] text-ink italic">
                Dad told the same story for the third time. We laughed
                anyway.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
