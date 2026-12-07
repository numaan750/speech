export default function LegalPage({ title, description, sections }) {
  return (
    <main className="w-full overflow-hidden pt-24 sm:pt-28">
      <section className="w-full py-12 sm:py-16">
        <div className="mycontainer">
          <header className="mx-auto max-w-full">
            <p className="inline-flex rounded-full border border-[#1E1E1E]/10 bg-white px-4 py-2 text-sm font-bold uppercase tracking-[0.16em] text-[#8A5A00]">
              Text To Speech
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-full text-base leading-7 text-[#454545] sm:text-lg sm:leading-8">
              {description}
            </p>
            <p className="mt-4 text-sm font-medium text-[#68645A]">
              Last updated: December 7, 2026
            </p>
          </header>

          <article className=" mt-8 max-w-full space-y-8 rounded-3xl sm:mt-10">
            {sections.map((section, index) => (
              <section
                key={section.title}
                aria-labelledby={`legal-section-${index}`}
                className="border-b border-[#1E1E1E]/10 pb-7 last:border-0 last:pb-0"
              >
                <h2
                  id={`legal-section-${index}`}
                  className="text-xl font-extrabold sm:text-2xl"
                >
                  {section.title}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 text-sm leading-7 text-[#454545] sm:text-base sm:leading-8"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#454545] sm:text-base sm:leading-8">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>
        </div>
      </section>
    </main>
  );
}
