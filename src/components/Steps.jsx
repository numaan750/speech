export default function Steps({ content }) {
  return (
    <section id="discover" className="mycontainer py-16">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
          {content.headingPrefix}{" "}
          <span className="text-[#FDC425]">{content.headingHighlight}</span>{" "}
          {content.headingRest}
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-base sm:text-lg">
          {content.intro}
        </p>
      </div>

      {/* Timeline */}
      <div className="relative mt-10">
        {/* Vertical line */}
        <div className="absolute bottom-0 left-6 top-0 w-1.5 -translate-x-1/2 rounded-full bg-[#FDC42529] md:left-1/2" />

        {content.items.map((step) => (
          <div
            id={step.id}
            key={step.number}
            className="relative flex items-center gap-6 py-6 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-10 md:py-8"
          >
            {/* Number circle */}
            <div className="z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FDC425] text-base font-bold text-white md:col-start-2 md:row-start-1 md:h-12 md:w-12 md:text-[18px]">
              {step.number}
            </div>

            {/* Content */}
            <div className={`md:row-start-1 ${step.position}`}>
              <h3 className="text-2xl font-bold sm:text-3xl">{step.title}</h3>
              <p className="mt-3 text-base sm:text-lg">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
