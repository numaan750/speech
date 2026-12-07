import Image from "next/image";

const features = [
  {
    title: "Upload Documents",
    description:
      "Upload supported documents & quickly transform written content into natural-sounding audio, making lengthy files easier to enjoy anytime, anywhere.",
    image: "/home-images/Upload-Documents.png",
  },
  {
    title: "Type & Paste Text",
    description:
      "Type your own content or paste existing text, then turn your written words into clear, natural-sounding audio in seconds.",
    image: "/home-images/Type-Paste-Text.png",
  },
  {
    title: "Web Links",
    description:
      "Type your own content or paste existing text, then turn your written words into clear, natural-sounding audio in seconds.",
    image: "/home-images/Web-Links.png",
  },
  {
    title: "Scan Text",
    description:
      "Scan printed pages or images to extract written text, then convert that content into clear audio for easier listening.",
    image: "/home-images/Scan-Text.png",
  },
  {
    title: "YouTube Videos",
    description:
      "Convert supported YouTube videos into audio and listen to tutorials, lessons, and other content whenever watching is not convenient.",
    image: "/home-images/YouTube-Videos.png",
  },
];

export default function Features() {
  return (
    <section id="features" className="mycontainer py-16">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
          One <span className="text-[#FDC425]">Platform</span>, Multiple Ways
          to Convert
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-base sm:text-lg">
          Choose how you want to add your text, notes, or documents, and turn
          your content into natural-sounding audio in just a few steps.
        </p>
      </div>

      {/* Cards: 3 upar, 2 neeche center mein */}
      <div className="mt-10 flex flex-wrap justify-center gap-6">
        {features.map((item) => (
          <div
            key={item.title}
            className="flex w-full flex-col items-center rounded-[40px] border-2 border-[#FDC425] p-6 text-center sm:w-[calc(50%-12px)] xl:w-[calc(33.333%-16px)]"
          >
            <Image
              src={item.image}
              alt={item.title}
              width={300}
              height={200}
              className="h-48 w-auto object-contain"
            />
            <h3 className="mt-6 text-2xl font-bold">{item.title}</h3>
            <p className="mt-3 text-base">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}