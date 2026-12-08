import Image from "next/image";
import { LuAudioLines, LuGauge, LuCirclePlay } from "react-icons/lu";
import naturalAudioImage from "../../public/home-images/Simple-Reading-Through-Natural-Audio.png";

const pointIcons = [LuAudioLines, LuGauge, LuCirclePlay];

export default function NaturalAudio({ content }) {
  return (
    <section className="mycontainer py-16">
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

      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[34fr_62fr] lg:gap-12">
        {/* Left: image */}
        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <Image
            src={naturalAudioImage}
            alt={content.imageAlt}
            placeholder="blur"
            sizes="(min-width: 1024px) 34vw, 90vw"
            className="h-auto w-full"
          />
        </div>

        {/* Right: content */}
        <div>
          <p className="text-base sm:text-lg lg:text-xl">
            {content.body}
          </p>

          <div className="mt-8 flex flex-col gap-6">
            {content.points.map((item, index) => {
              const Icon = pointIcons[index];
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
