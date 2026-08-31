import Reveal from "./Reveal";

const cases = [
  {
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop",
    alt: "Friends laughing together around a table outdoors",
    title: "The story someone always tells",
    body: "The one your uncle repeats at every holiday, word for word, and everyone lets him.",
    offset: "md:mt-0",
  },
  {
    image:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=1200&auto=format&fit=crop",
    alt: "A couple walking closely and talking on a quiet street",
    title: "The voice you'd know anywhere",
    body: "A ten-second voicemail, kept long after the reason for calling was forgotten.",
    offset: "md:mt-16",
  },
  {
    image:
      "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?q=80&w=1200&auto=format&fit=crop",
    alt: "A quiet mountain overlook at golden hour",
    title: "The place that means something now",
    body: "Nowhere special, until it was the last place you went together.",
    offset: "md:mt-4",
  },
];

export default function UseCases() {
  return (
    <section id="moments" className="py-24 md:py-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <Reveal>
          <h2 className="font-display text-[30px] sm:text-[38px] leading-[1.2] text-ink max-w-[520px]">
            Not every memory needs saving. These are the ones that do.
          </h2>
        </Reveal>

        <div className="mt-14 md:mt-20 grid md:grid-cols-3 gap-10 md:gap-8">
          {cases.map((c, i) => (
            <Reveal key={c.title} delay={i * 90} className={c.offset}>
              <div className="group">
                <div className="overflow-hidden rounded-[4px] aspect-[4/5]">
                  <img
                    src={c.image}
                    alt={c.alt}
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.045]"
                  />
                </div>
                <h3 className="mt-5 font-display text-[19px] text-ink leading-snug">
                  {c.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink-soft max-w-[300px]">
                  {c.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
