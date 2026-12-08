export default function Definition({ content }) {
  return (
    <section
      aria-labelledby="text-to-speech-definition"
      className="mycontainer py-16"
    >
      <div className="rounded-[40px] border border-[#FDC425]/60 bg-[#FDC425]/10 p-6 sm:p-10 lg:p-14">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#8A5A00]">
          {content.eyebrow}
        </p>
        <h2
          id="text-to-speech-definition"
          className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl"
        >
          {content.titlePrefix}{" "}
          <span className="text-[#D99500]">{content.titleHighlight}</span>
        </h2>
        <div className="mt-6 grid gap-5 text-base leading-7 text-[#454545] sm:text-lg sm:leading-8 lg:grid-cols-2 lg:gap-10">
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
