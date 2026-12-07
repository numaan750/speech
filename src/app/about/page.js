import Link from "next/link";
import {
  FaArrowRight,
  FaFileAlt,
  FaHeadphones,
  FaKeyboard,
  FaLink,
  FaPlay,
} from "react-icons/fa";

export const metadata = {
  title: "About Us | Text To Speech",
  description:
    "Learn how Text To Speech helps you turn written content into natural-sounding audio and listen wherever life takes you.",
};

const contentSources = [
  {
    icon: FaKeyboard,
    title: "Type or paste text",
    description:
      "Start with your own words, notes, or any text you want to hear aloud.",
  },
  {
    icon: FaFileAlt,
    title: "Use your documents",
    description:
      "Bring written material with you and turn it into audio for convenient listening.",
  },
  {
    icon: FaLink,
    title: "Listen to more",
    description:
      "Convert web pages, scanned content, and YouTube videos into audio.",
  },
];

const steps = [
  {
    number: "01",
    title: "Add your content",
    description:
      "Type or paste text, or choose the kind of content you want to listen to.",
  },
  {
    number: "02",
    title: "Turn it into audio",
    description:
      "Create clear, natural-sounding speech from the words on your screen.",
  },
  {
    number: "03",
    title: "Listen your way",
    description:
      "Press play and enjoy your content at home, at work, or on the go.",
  },
];

const audiences = [
  "Students reviewing notes and learning materials",
  "Readers enjoying articles and written content",
  "Creators listening back to drafts and scripts",
  "Professionals fitting more listening into a busy day",
];

export default function AboutPage() {
  return (
    <main className="w-full overflow-hidden pt-24 sm:pt-28">
      <section className="w-full bg-[#FBFFEE]">
        <div className="mycontainer flex flex-col items-center py-16 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#1E1E1E]/10 bg-white px-4 py-2 text-sm font-bold uppercase tracking-[0.16em] text-[#8A5A00]">
            <FaHeadphones aria-hidden="true" />
            About Text To Speech
          </p>
          <h1 className="mt-6 max-w-5xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Make your words{" "}
            <span className="text-[#D99500]">easy to listen to.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-7 text-[#3D3A31] sm:text-lg sm:leading-8">
            Text To Speech helps turn the written content you already use into
            natural-sounding audio. Listen to text, documents, web pages,
            scanned content, and YouTube videos wherever your day takes you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="https://apps.apple.com/pk/app/text-to-speech-narrova/id6755509921"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#F9BF1D] to-[#E99B14] px-6 py-3 font-bold text-white shadow-sm transition-opacity hover:opacity-85"
            >
              <FaHeadphones aria-hidden="true" />
              Get The App
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#1E1E1E]/20 bg-white px-6 py-3 font-semibold text-[#1E1E1E] transition-colors hover:bg-[#FFF3C4]"
            >
              Explore the home page
              <FaArrowRight aria-hidden="true" className="text-sm" />
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#FBFFEE] py-16">
        <div className="mycontainer grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#B47A00]">
              Our purpose
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              A more flexible way to enjoy what you read.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-7 text-[#454545] sm:text-lg sm:leading-8">
            <p>
              Reading does not always fit the moment. You might be commuting,
              taking a break from a screen, or getting through a long list of
              notes. Listening gives your written content another way to fit
              into your day.
            </p>
            <p>
              We bring useful text-to-speech tools together in one place, so
              it is simple to move from written words to audio and continue
              listening when it works for you.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#F6F0D8] py-16">
        <div className="mycontainer">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#B47A00]">
              Made for your content
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Bring your words. We’ll make them audio.
            </h2>
            <p className="mt-4 text-base leading-7 text-[#454545] sm:text-lg">
              Start with the content you have and choose a simple way to listen.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {contentSources.map((source) => {
              const Icon = source.icon;

              return (
                <article
                  key={source.title}
                  className="h-full rounded-3xl border border-[#1E1E1E]/5 bg-[#FBFFEE] p-6 shadow-sm sm:p-8"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDC425]/25 text-xl text-[#9A6900]">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{source.title}</h3>
                  <p className="mt-3 leading-7 text-[#555]">
                    {source.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#FBFFEE] py-16">
        <div className="mycontainer">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#B47A00]">
                Simple by design
              </p>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
                From written words to listening in three steps.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {steps.map((step) => (
                <article
                  key={step.number}
                  className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-[#1E1E1E]/5"
                >
                  <p className="text-sm font-extrabold tracking-widest text-[#B47A00]">
                    {step.number}
                  </p>
                  <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#555] sm:text-base">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#FBFFEE] py-16">
        <div className="mycontainer grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#8A5A00]">
              Audio for everyday life
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              Listen in the way that works for you.
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-[#454545] sm:text-lg sm:leading-8">
              Whether you are learning, creating, reading, or working, turn
              your written material into audio and make listening part of your
              routine.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {audiences.map((audience) => (
              <li
                key={audience}
                className="flex min-h-24 items-center gap-4 rounded-2xl border border-[#1E1E1E]/5 bg-white p-5 leading-6 shadow-sm"
              >
                <FaPlay
                  aria-hidden="true"
                  className="shrink-0 text-sm text-[#D99500]"
                />
                {audience}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
