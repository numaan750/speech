export const pendingHomeSectionKey = "pending-home-section";

export function scrollToHomeSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const navbarHeight =
    document.querySelector("[data-site-navbar]")?.getBoundingClientRect()
      .height ?? 0;
  const top =
    section.getBoundingClientRect().top + window.scrollY - navbarHeight;

  window.scrollTo({
    top: Math.max(0, top),
    behavior: "smooth",
  });
}

export function navigateToHomeSection(
  sectionId,
  pathname,
  router,
  homePath = "/",
) {
  if (pathname === homePath) {
    scrollToHomeSection(sectionId);
    return;
  }

  window.sessionStorage.setItem(pendingHomeSectionKey, sectionId);
  router.push(homePath, { scroll: false });
}
