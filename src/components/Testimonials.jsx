import { LuUser, LuStar } from "react-icons/lu";

export default function Testimonials({ content }) {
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
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
        {content.reviews.map((review) => (
          <div
            key={review.name}
            className="relative flex flex-col items-center rounded-3xl bg-[#FDC425]/16 p-6 text-center"
          >
            {/* User icon */}
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#FDC425]/25">
              <LuUser className="h-10 w-10 text-[#FDC425]" />
            </div>

            <h3 className="mt-4 text-xl font-bold">{review.name}</h3>

            {/* Stars */}
            <div className="mt-2 flex gap-1" aria-label={content.ratingLabel}>
              {Array.from({ length: review.rating }, (_, index) => index + 1).map((star) => (
                <LuStar
                  key={star}
                  className="h-5 w-5 fill-[#FDC425] text-[#FDC425]"
                />
              ))}
            </div>

            <p className="mt-4 text-base sm:text-lg">{review.text}</p>

            {/* Bottom tail */}
            <div className="absolute left-1/2 top-full h-10 w-20 -translate-x-1/2 bg-[#FDC425]/16 [clip-path:polygon(0_0,100%_0,50%_100%)]" />
          </div>
        ))}
      </div>
    </section>
  );
}
