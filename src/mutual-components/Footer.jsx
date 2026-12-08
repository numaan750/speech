import Image from "next/image";
import Link from "next/link";
import HomeSectionLink from "./HomeSectionLink";
import { FaApple } from "react-icons/fa";
import { FaLinkedin, FaFacebookF, FaInstagram, FaYoutube, FaHeart } from "react-icons/fa";
import { LuFileAudio } from "react-icons/lu";
import logoImage from "../../public/Text-To-Speech.png";

const links = [
  { key: "privacy", href: "/privacy-policy" },
  { key: "terms", href: "/terms-and-conditions" },
  { key: "about", href: "/about" },
  { key: "blog", href: "/blog" },
  { key: "contact", sectionId: "contact" },
];

const socials = [
  { name: "LinkedIn", icon: FaLinkedin },
  { name: "Facebook", icon: FaFacebookF },
  { name: "Instagram", icon: FaInstagram },
  { name: "YouTube", icon: FaYoutube },
];

export default function Footer({ content, homePath = "/" }) {
  return (
    <footer>
      {/* Download card: upar aadha white, neeche aadha cream */}
      <div className="relative">
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[#FDC425]/16" />

        <div className="mycontainer relative">
          <div className="flex flex-col items-center rounded-[40px] bg-[#FFD971] px-6 py-10 text-center md:rounded-[64px] md:py-14">
            <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              {content.ctaTitle}
            </h2>
            <p className="mt-4 max-w-3xl text-base sm:text-lg lg:text-xl">
              {content.ctaBody}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="https://apps.apple.com/pk/app/text-to-speech-narrova/id6755509921"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={content.appAria}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#F9BF1D] to-[#E99B14] px-3 py-2 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-85 min-[400px]:px-5 sm:text-base"
              >
                <FaApple aria-hidden="true" className="text-lg sm:text-xl" />
                <span>{content.ctaButton}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer content */}
      <div className="bg-[#FDC425]/16">
        <div className="mycontainer flex flex-col items-center pb-10 pt-12 text-center">
          {/* Logo */}
          <HomeSectionLink
            sectionId="home"
            homePath={homePath}
            className="cursor-pointer"
          >
            <Image
              src={logoImage}
              alt={content.logoAlt}
              className="h-[70px] w-[70px]"
            />
          </HomeSectionLink>
          <h3 className="mt-4 text-[20px] font-extrabold sm:text-[24px]">
            <HomeSectionLink
              sectionId="home"
              homePath={homePath}
              className="cursor-pointer transition-opacity hover:opacity-70"
            >
              Text To Speech
            </HomeSectionLink>
          </h3>

          {/* Links */}
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-base font-bold sm:gap-x-12 sm:text-lg">
            {links.map((link) => (
              <li key={link.key}>
                {link.sectionId ? (
                  <HomeSectionLink
                    sectionId={link.sectionId}
                    homePath={homePath}
                    className="cursor-pointer text-left transition-opacity hover:opacity-70"
                  >
                    {content[link.key]}
                  </HomeSectionLink>
                ) : (
                  <Link
                    href={link.href}
                    className="cursor-pointer transition-opacity hover:opacity-70"
                  >
                    {content[link.key]}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Copyright */}
          <p className="mt-8 max-w-xs text-sm sm:max-w-sm sm:text-base">
            {content.copyright}
          </p>

          {/* Social icons */}
          {/* <div className="mt-8 flex items-center gap-6">
            {socials.map((item) => {
              const Icon = item.icon;
              return (
                <span key={item.name} role="img" aria-label={item.name}>
                  <Icon className="h-6 w-6" />
                </span>
              );
            })}
          </div> */}
        </div>
      </div>
    </footer>
  );
}
