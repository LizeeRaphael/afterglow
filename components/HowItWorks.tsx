import Reveal from "./Reveal";

const steps = [
  {
    n: "01",
    title: "Capture it as it happens",
    body: "A photo, a voice memo, a few typed words — save it straight from the moment, before it blurs into everything else that day.",
  },
  {
    n: "02",
    title: "Give it a little context",
    body: "Who was there, where it was, why it mattered. Thirty seconds now saves you from forgetting later.",
  },
  {
    n: "03",
    title: "Find it again, years from now",
    body: "Search by person, place or feeling. Afterglow resurfaces old moments on the days they'd mean the most.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-24 md:py-32 border-t border-ink/[0.07]"
    >
      <div className="mx-auto max-w-content px-6 md:px-10">
        <Reveal>
          <h2 className="font-display text-[30px] sm:text-[38px] leading-[1.2] text-ink max-w-[480px]">
            How it works
          </h2>
        </Reveal>

        <div className="mt-14 md:mt-16 grid md:grid-cols-3 gap-x-8 gap-y-12">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <div className="border-t border-ink/15 pt-6">
                <span className="font-display italic text-[15px] text-ember">
                  {s.n}
                </span>
                <h3 className="mt-4 font-display text-[20px] text-ink leading-snug">
                  {s.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-ink-soft max-w-[300px]">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
