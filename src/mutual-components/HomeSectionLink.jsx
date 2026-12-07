"use client";

import { usePathname, useRouter } from "next/navigation";
import { navigateToHomeSection } from "./sectionNavigation";

export default function HomeSectionLink({ sectionId, className, children }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => navigateToHomeSection(sectionId, pathname, router)}
      className={className}
    >
      {children}
    </button>
  );
}
