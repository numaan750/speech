import { LuMic, LuBookOpen } from "react-icons/lu";
import { PiStudentBold, PiBriefcaseMetalBold } from "react-icons/pi";

const audienceIcons = [PiStudentBold, LuMic, PiBriefcaseMetalBold, LuBookOpen];

export default function Audience({ content }) {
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

      {/* Cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {content.items.map((item, index) => {
          const Icon = audienceIcons[index];
          return (
            <div
              key={item.title}
              className="flex flex-col items-center rounded-[40px] border border-[#FDC425] bg-white p-6 text-center"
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
