import Reveal from "./Reveal";

export default function Problem() {
  return (
    <section className="py-24 md:py-36 border-t border-ink/[0.07]">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <Reveal>
              <p className="text-[15px] text-ink-soft">The problem</p>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <Reveal>
              <p className="font-display text-[26px] sm:text-[32px] md:text-[38px] leading-[1.35] text-ink max-w-[680px]">
                Your camera roll has fourteen thousand photos in it. Most of
                them are screenshots, receipts and the same sunset, taken
                twice. Somewhere in there is a voice you'd give anything to
                hear again — but you'd never find it.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-6 text-[17px] leading-[1.7] text-ink-soft max-w-[560px]">
                We don't lose our memories because they weren't worth
                keeping. We lose them because nothing was built to hold the
                ones that mattered, separately from the ones that didn't.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
