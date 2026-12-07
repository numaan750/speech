import { LuMic, LuBookOpen } from "react-icons/lu";
import { PiStudentBold, PiBriefcaseMetalBold } from "react-icons/pi";

const audience = [
  {
    title: "For Students",
    description:
      "Turn study notes, textbooks, and learning materials into audio for easier revision and everyday learning.",
    icon: PiStudentBold,
  },
  {
    title: "For Creators",
    description:
      "Convert scripts, written ideas, and online content into audio to simplify voiceovers and support creative projects.",
    icon: LuMic,
  },
  {
    title: "For Professionals",
    description:
      "Transform reports, business documents, and web articles into audio to stay informed while managing daily tasks.",
    icon: PiBriefcaseMetalBold,
  },
  {
    title: "For Readers",
    description:
      "Enjoy articles, blogs, and written content as audio while travelling, walking, relaxing, or completing everyday activities.",
    icon: LuBookOpen,
  },
];

export default function Audience() {
  return (
    <section className="mycontainer py-16">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
          Make Every Word Worth{" "}
          <span className="text-[#FDC425]">Listening</span> To
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-base sm:text-lg">
          Discover how our text-to-speech tool makes everyday reading easier by
          turning your content into audio, wherever life takes you.
        </p>
      </div>

      {/* Cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {audience.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex flex-col items-center rounded-[40px] border border-[#FDC425] p-6 text-center"
            >
              <Icon className="h-12 w-12 text-[#FDC425]" />
              <h3 className="mt-6 text-2xl font-bold">{item.title}</h3>
              <p className="mt-3 text-base">{item.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
