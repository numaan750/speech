import Image from "next/image";
import scanTextImage from "../../public/home-images/Scan-Text.png";
import typePasteTextImage from "../../public/home-images/Type-Paste-Text.png";
import uploadDocumentsImage from "../../public/home-images/Upload-Documents.png";
import webLinksImage from "../../public/home-images/Web-Links.png";
import youtubeVideosImage from "../../public/home-images/YouTube-Videos.png";

const featureImages = [
  uploadDocumentsImage,
  typePasteTextImage,
  webLinksImage,
  scanTextImage,
  youtubeVideosImage,
];

export default function Features({ content }) {
  return (
    <section id="features" className="mycontainer py-16">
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

      {/* Cards: 3 upar, 2 neeche center mein */}
      <div className="mt-10 flex flex-wrap justify-center gap-6">
        {content.items.map((item, index) => (
          <div
            key={item.title}
            className="flex w-full flex-col items-center rounded-[40px] border-2 border-[#FDC425] bg-white p-6 text-center sm:w-[calc(50%-12px)] xl:w-[calc(33.333%-16px)]"
          >
            <Image
              src={featureImages[index]}
              alt={item.alt}
              placeholder="blur"
              sizes="(min-width: 1280px) 18rem, (min-width: 640px) 40vw, 80vw"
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
