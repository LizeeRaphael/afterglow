import Reveal from "./Reveal";

export default function Statement() {
  return (
    <section id="about" className="py-28 md:py-40">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <Reveal>
          <p className="font-display text-ink text-[30px] sm:text-[42px] md:text-[52px] leading-[1.25] text-center max-w-[900px] mx-auto">
            Memory fades a little every time you try to hold it in your
            head. Afterglow just gives it somewhere else to live.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
