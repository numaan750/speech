import Image from "next/image";
import Link from "next/link";
import HomeSectionLink from "./HomeSectionLink";
import { FaApple } from "react-icons/fa";
import { FaLinkedin, FaFacebookF, FaInstagram, FaYoutube, FaHeart } from "react-icons/fa";
import { LuFileAudio } from "react-icons/lu";

const links = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms-and-conditions" },
  { name: "About Us", href: "/about" },
  { name: "Blogs", href: "/blog" },
  { name: "Contact Us", sectionId: "contact" },
];

const socials = [
  { name: "LinkedIn", icon: FaLinkedin },
  { name: "Facebook", icon: FaFacebookF },
  { name: "Instagram", icon: FaInstagram },
  { name: "YouTube", icon: FaYoutube },
];

export default function Footer() {
  return (
    <footer>
      {/* Download card: upar aadha white, neeche aadha cream */}
      <div className="relative">
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[#FDC425]/16" />

        <div className="mycontainer relative">
          <div className="flex flex-col items-center rounded-[40px] bg-[#FFD971] px-6 py-10 text-center md:rounded-[64px] md:py-14">
            <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Download the Text to Speech App
            </h2>
            <p className="mt-4 max-w-3xl text-base sm:text-lg lg:text-xl">
              Create and manage invoices anytime, anywhere with our powerful
              mobile app. All your billing tools in one powerful mobile app.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="https://apps.apple.com/pk/app/text-to-speech-narrova/id6755509921"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download on the App Store"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#F9BF1D] to-[#E99B14] px-3 py-2 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-85 min-[400px]:px-5 sm:text-base"
              >
                <FaApple aria-hidden="true" className="text-lg sm:text-xl" />
                <span>Get The App</span>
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
            className="cursor-pointer"
          >
            <Image src="/Text-To-Speech.png" alt="Text-To-Speech" width={70} height={70} />
          </HomeSectionLink>
          <h3 className="mt-4 text-[20px] font-extrabold sm:text-[24px]">
            <HomeSectionLink
              sectionId="home"
              className="cursor-pointer transition-opacity hover:opacity-70"
            >
              Text To Speech
            </HomeSectionLink>
          </h3>

          {/* Links */}
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-base font-bold sm:gap-x-12 sm:text-lg">
            {links.map((link) => (
              <li key={link.name}>
                {link.sectionId ? (
                  <HomeSectionLink
                    sectionId={link.sectionId}
                    className="cursor-pointer text-left transition-opacity hover:opacity-70"
                  >
                    {link.name}
                  </HomeSectionLink>
                ) : (
                  <Link
                    href={link.href}
                    className="cursor-pointer transition-opacity hover:opacity-70"
                  >
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Copyright */}
          <p className="mt-8 max-w-xs text-sm sm:max-w-sm sm:text-base">
            © 2025 Soulmate Art. Built with{" "}
            <FaHeart className="inline h-4 w-4 align-[-2px]" /> by Devsrank
            Pvt. Ltd. All rights reserved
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