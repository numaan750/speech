"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaApple, FaBars, FaTimes } from "react-icons/fa";
import logoImage from "../../public/Text-To-Speech.png";
import {
  navigateToHomeSection,
  pendingHomeSectionKey,
  scrollToHomeSection,
} from "./sectionNavigation";

const navLinks = [
  { key: "home", sectionId: "home" },
  { key: "features", sectionId: "features" },
  { key: "about", href: "/about" },
  { key: "discover", sectionId: "discover" },
  { key: "blog", href: "/blog" },
  { key: "contact", sectionId: "contact" },
];

export default function Navbar({ content, homePath = "/" }) {
  const [open, setOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    let previousScrollY = window.scrollY;

    function handleScroll() {
      const currentScrollY = window.scrollY;

      if (open || currentScrollY < 80) {
        setNavVisible(true);
      } else if (currentScrollY - previousScrollY > 5) {
        setNavVisible(false);
      } else if (previousScrollY - currentScrollY > 5) {
        setNavVisible(true);
      }

      previousScrollY = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionId = window.sessionStorage.getItem(pendingHomeSectionKey);
    if (!sectionId) return;

    let secondFrameId;
    const firstFrameId = window.requestAnimationFrame(() => {
      secondFrameId = window.requestAnimationFrame(() => {
        scrollToHomeSection(sectionId);
        window.sessionStorage.removeItem(pendingHomeSectionKey);
      });
    });

    return () => {
      window.cancelAnimationFrame(firstFrameId);
      window.cancelAnimationFrame(secondFrameId);
    };
  }, [pathname]);

  function closeMenu() {
    setOpen(false);
  }

  function navigateToSection(sectionId) {
    closeMenu();
    navigateToHomeSection(sectionId, pathname, router, homePath);
  }

  function renderNavLink(link) {
    const className =
      "block cursor-pointer whitespace-nowrap text-[#1E1E1E] transition-opacity hover:opacity-70";

    if (link.sectionId) {
      return (
        <button
          type="button"
          onClick={() => navigateToSection(link.sectionId)}
          className={className}
        >
          {content[link.key]}
        </button>
      );
    }

    return (
      <Link href={link.href} onClick={closeMenu} className={className}>
        {content[link.key]}
      </Link>
    );
  }

  return (
    <header
      data-site-navbar
      className={`fixed inset-x-0 top-0 z-50 pt-4 transition-transform duration-300 ease-in-out ${
        navVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav className="mycontainer relative flex items-center justify-between rounded-full bg-[#F9BF1D3D] px-3 sm:px-4 py-3 shadow-sm backdrop-blur-xl">
        <div className="flex items-center gap-2 md:flex-1">
          <button
            type="button"
            onClick={() => setOpen((isOpen) => !isOpen)}
            aria-label={open ? content.closeMenu : content.openMenu}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="cursor-pointer text-[24px] text-[#1E1E1E] xl:hidden"
          >
            {open ? (
              <FaTimes aria-hidden="true" />
            ) : (
              <FaBars aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => navigateToSection("home")}
            aria-label={content.logoAlt}
            className="flex cursor-pointer items-center gap-2 text-[14px] sm:text-[16px] font-bold text-[#1E1E1E] min-[480px]:absolute min-[480px]:left-1/2 min-[480px]:-translate-x-1/2 xl:static xl:translate-x-0"
          >
            <Image
              src={logoImage}
              alt={content.logoAlt}
              className="h-10 w-auto object-contain"
            />
            <span className="hidden min-[390px]:inline">Text To Speech</span>
          </button>
        </div>

        <ul className="hidden items-center gap-8 text-base font-semibold xl:flex">
          {navLinks.map((link) => (
            <li key={link.key}>{renderNavLink(link)}</li>
          ))}
        </ul>

        <div className="flex md:flex-1 md:justify-end">
          <a
            href="https://apps.apple.com/pk/app/text-to-speech-narrova/id6755509921"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={content.appAria}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#F9BF1D] to-[#E99B14] px-3 py-2 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-85 min-[400px]:px-5 sm:text-base"
          >
            <FaApple aria-hidden="true" className="text-lg sm:text-xl" />
            <span>{content.getApp}</span>
          </a>
        </div>

        {open && (
          <ul
            id="mobile-navigation"
            className="absolute left-0 top-full mt-2 flex w-full flex-col gap-4 rounded-2xl border border-[#1E1E1E]/10 bg-[#FFF3C4] p-5 font-semibold shadow-md xl:hidden"
          >
            {navLinks.map((link) => (
              <li key={link.key}>{renderNavLink(link)}</li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
