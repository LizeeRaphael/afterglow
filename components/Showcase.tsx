import { Mic, MapPin } from "lucide-react";
import Reveal from "./Reveal";

export default function Showcase() {
  return (
    <section className="py-24 md:py-32 border-t border-ink/[0.07]">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-7">
            <Reveal>
              <h2 className="font-display text-[30px] sm:text-[38px] leading-[1.2] text-ink max-w-[540px]">
                Every memory, kept the way it actually happened.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            <Reveal delay={80}>
              <p className="text-[16px] leading-[1.7] text-ink-soft md:text-right max-w-[380px] md:ml-auto">
                A photo with the context still attached. A voice note you
                can hear again, not just read about. A place, marked for
                what it meant.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Floating card composition */}
        <div className="relative mt-16 md:mt-20 rounded-[6px] bg-clay/60 px-6 py-16 md:px-16 md:py-24 overflow-hidden">
          <div className="pointer-events-none absolute inset-0 grain" />

          <div className="relative flex flex-wrap justify-center gap-6 md:gap-10">
            {/* Card 1 — photo memory */}
            <Reveal
              delay={0}
              className="w-[220px] md:w-[240px] -rotate-[3deg] md:-translate-y-4"
            >
              <div className="rounded-[4px] bg-paper shadow-[0_25px_50px_-20px_rgba(34,29,24,0.35)] overflow-hidden hover:-translate-y-2 hover:rotate-0 transition-all duration-500">
                <img
                  src="https://images.unsplash.com/photo-1519832979-6fa011b87667?q=80&w=800&auto=format&fit=crop"
                  alt="Two sisters laughing on a porch step"
                  className="w-full aspect-[4/5] object-cover"
                />
                <div className="px-4 py-3">
                  <p className="text-[11px] text-ink-soft/70">March 2, 2023</p>
                  <p className="mt-1 text-[13.5px] text-ink leading-snug">
                    The porch step, the summer everything changed.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Card 2 — voice note */}
            <Reveal
              delay={120}
              className="w-[220px] md:w-[240px] rotate-[2deg] md:translate-y-6"
            >
              <div className="rounded-[4px] bg-paper/70 backdrop-blur-md border border-ink/[0.06] shadow-[0_25px_50px_-20px_rgba(34,29,24,0.3)] px-5 py-6 hover:-translate-y-2 hover:rotate-0 transition-all duration-500">
                <div className="flex items-center gap-2 text-ink-soft">
                  <Mic size={15} />
                  <span className="text-[11px]">0:14 voice note</span>
                </div>
                <div className="mt-4 flex items-end gap-[3px] h-10">
                  {[6, 14, 22, 12, 28, 18, 9, 24, 15, 30, 10, 20, 8, 16].map(
                    (h, idx) => (
                      <span
                        key={idx}
                        className="w-[3px] bg-ember/70 rounded-full"
                        style={{ height: `${h}px` }}
                      />
                    )
                  )}
                </div>
                <p className="mt-4 text-[13.5px] text-ink leading-snug italic font-display">
                  "Okay, so you'll never believe what just happened—"
                </p>
              </div>
            </Reveal>

            {/* Card 3 — place */}
            <Reveal
              delay={240}
              className="w-[220px] md:w-[240px] -rotate-[1deg] md:-translate-y-2"
            >
              <div className="rounded-[4px] bg-paper shadow-[0_25px_50px_-20px_rgba(34,29,24,0.35)] overflow-hidden hover:-translate-y-2 hover:rotate-0 transition-all duration-500">
                <img
                  src="https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=800&auto=format&fit=crop"
                  alt="A quiet coastal road at dusk"
                  className="w-full aspect-[4/5] object-cover"
                />
                <div className="px-4 py-3">
                  <div className="flex items-center gap-1.5 text-ink-soft/70">
                    <MapPin size={11} />
                    <span className="text-[11px]">Highway 1</span>
                  </div>
                  <p className="mt-1 text-[13.5px] text-ink leading-snug">
                    Where we pulled over for no reason at all.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Card 4 — written note */}
            <Reveal
              delay={360}
              className="w-[220px] md:w-[240px] rotate-[3deg] md:translate-y-10"
            >
              <div className="rounded-[4px] bg-paper/70 backdrop-blur-md border border-ink/[0.06] shadow-[0_25px_50px_-20px_rgba(34,29,24,0.3)] px-5 py-6 hover:-translate-y-2 hover:rotate-0 transition-all duration-500">
                <p className="text-[11px] text-ink-soft/70">
                  Written, 11:58 PM
                </p>
                <p className="mt-3 text-[14px] text-ink leading-[1.55] font-display italic">
                  She fell asleep mid-sentence again. I let her finish the
                  story in the morning.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
