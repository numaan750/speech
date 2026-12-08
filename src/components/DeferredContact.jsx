"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

function ContactPlaceholder({ label }) {
  return (
    <section
      aria-label={label}
      aria-busy="true"
      className="mycontainer min-h-[46rem] py-16"
    >
      <div className="grid animate-pulse gap-10 lg:grid-cols-[40fr_48fr] lg:gap-16">
        <div>
          <div className="h-12 w-56 max-w-full rounded-xl bg-[#F6E8B9]" />
          <div className="mt-5 h-5 w-full max-w-md rounded bg-[#F6E8B9]" />
          <div className="mt-3 h-5 w-4/5 max-w-sm rounded bg-[#F6E8B9]" />
        </div>
        <div className="min-h-[32rem] rounded-[40px] border border-[#FDC425]/50 bg-white/40" />
      </div>
    </section>
  );
}

const Contact = dynamic(() => import("./Contact"), {
  loading: () => null,
});

export default function DeferredContact({ content }) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (!("IntersectionObserver" in window)) {
      const timeoutId = window.setTimeout(() => setShouldLoad(true), 0);
      return () => window.clearTimeout(timeoutId);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShouldLoad(true);
        observer.disconnect();
      },
      { rootMargin: "800px 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div id="contact" ref={sectionRef}>
      {shouldLoad ? (
        <Contact content={content} />
      ) : (
        <ContactPlaceholder label={content.loadingLabel} />
      )}
    </div>
  );
}
