import Image from "next/image";
import { LuAudioLines, LuGauge, LuCirclePlay } from "react-icons/lu";

const points = [
  {
    title: "Natural Voices",
    description: "Expressive tone and pacing that sound genuinely human.",
    icon: LuAudioLines,
  },
  {
    title: "Flexible Speed Control",
    description: "Adjust playback from relaxed reading to fast review.",
    icon: LuGauge,
  },
  {
    title: "Instant Audio Workflow",
    description: "Paste text, hit play, or export clean audio in seconds.",
    icon: LuCirclePlay,
  },
];

export default function NaturalAudio() {
  return (
    <section className="mycontainer py-16">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
          Simple Reading Through <span className="text-[#FDC425]">Natural</span>{" "}
          Audio
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-base sm:text-lg">
          We turn written words into lifelike, human-sounding speech so
          students, creators, professionals, and readers can listen anywhere.
        </p>
      </div>

      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[34fr_62fr] lg:gap-12">
        {/* Left: image */}
        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <Image
            src="/home-images/Simple-Reading-Through-Natural-Audio.png"
            alt="People listening to audio with headphones"
            width={816}
            height={920}
            sizes="(min-width: 1024px) 34vw, 90vw"
            className="h-auto w-full"
          />
        </div>

        {/* Right: content */}
        <div>
          <p className="text-base sm:text-lg lg:text-xl">
            Staring at screens for hours slows you down and causes unnecessary
            eye strain. We built our text-to-speech platform to give you a
            calmer, faster way to consume articles, study notes, and documents.
            Just paste your text, pick a natural AI voice, and listen at your
            own pace while walking, commuting, or working.
          </p>

          <div className="mt-8 flex flex-col gap-6">
            {points.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FDC42529] sm:h-12 sm:w-12">
                    <Icon className="h-6 w-6 text-[#FDC425] sm:h-6 sm:w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-base">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
