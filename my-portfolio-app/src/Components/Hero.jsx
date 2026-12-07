import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaArrowRight,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";
import { SiMongodb, SiNextdotjs } from "react-icons/si";

const EMAIL = "sakshiprajapati696@gmail.com";
const GITHUB_URL = "https://github.com/prajapatisakshi696-cmd";
const LINKEDIN_URL = "https://www.linkedin.com/in/sakshi-rodhia";
const RESUME_URL = "/Sakshi_Resume(full stack developer).pdf";
const PHOTO_URL = "/Profile.jpeg";

const SOCIALS = [
  { href: GITHUB_URL, label: "GitHub profile", Icon: FaGithub, external: true },
  { href: LINKEDIN_URL, label: "LinkedIn profile", Icon: FaLinkedin, external: true },
  { href: `mailto:${EMAIL}`, label: "Email me", Icon: FaEnvelope },
];

const TECHNOLOGIES = [
  { label: "React", Icon: FaReact, color: "text-cyan-300", position: "left-0 top-[18%]" },
  { label: "Node.js", Icon: FaNodeJs, color: "text-green-400", position: "right-0 top-[18%]" },
  { label: "MongoDB", Icon: SiMongodb, color: "text-green-400", position: "left-0 bottom-[18%]" },
  { label: "Next.js", Icon: SiNextdotjs, color: "text-white", position: "right-0 bottom-[18%]" },
];

export default function Hero() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .from("[data-hero='item']", {
            opacity: 0,
            y: 22,
            duration: 0.7,
            stagger: 0.1,
          })
          .from(
            "[data-hero='photo']",
            { opacity: 0, scale: 0.94, duration: 0.85, ease: "power2.out" },
            0.15
          );
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="home"
      ref={root}
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-28 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 42% 58% at 76% 48%, rgba(124,58,237,0.15), transparent 76%), radial-gradient(ellipse 48% 44% at 8% 16%, rgba(168,85,247,0.08), transparent 78%), #050510",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] xl:gap-20">
        <div className="text-center lg:text-left">
          <span
            data-hero="item"
            className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-purple-100 sm:text-sm"
          >
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
            Available for Opportunities
          </span>

          <h1
            data-hero="item"
            className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-500 bg-clip-text text-transparent">
              Sakshi Prajapati
            </span>
          </h1>

          <h2
            data-hero="item"
            className="mt-4 text-2xl font-semibold sm:text-3xl"
          >
            <span className="bg-gradient-to-r from-violet-300 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              Full Stack Developer
            </span>
          </h2>

          <p
            data-hero="item"
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-300/80 sm:text-lg lg:mx-0"
          >
            I&apos;m a Full Stack Developer specializing in React.js, Node.js,
            Express.js, and MongoDB. I build responsive web applications,
            develop REST APIs, implement authentication, and create practical
            user-focused solutions.
          </p>

          <div data-hero="item" className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-950/35 transition hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
            >
              View My Projects
              <FaArrowRight aria-hidden="true" className="text-xs transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={RESUME_URL}
              download
              className="inline-flex items-center gap-2 rounded-full border border-purple-300/35 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-gray-100 transition hover:border-purple-300/70 hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
            >
              <FaDownload aria-hidden="true" className="text-xs" />
              Download Resume
            </a>
          </div>

          <div data-hero="item" className="mt-7 flex justify-center gap-3 lg:justify-start">
            {SOCIALS.map(({ href, label, Icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-lg text-gray-300 transition hover:border-purple-300/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div data-hero="photo" className="relative flex w-full max-w-[25rem] justify-center px-8 py-10 sm:px-10">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/15 blur-3xl sm:h-80 sm:w-80"
            />
            <div className="relative h-64 w-64 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-purple-700 p-[3px] shadow-[0_0_36px_rgba(168,85,247,0.24)] sm:h-72 sm:w-72 lg:h-80 lg:w-80">
              <div className="h-full w-full overflow-hidden rounded-full border border-white/10 bg-white">
                <img
                  src={PHOTO_URL}
                  alt="Sakshi Prajapati"
                  width="1024"
                  height="1536"
                  fetchpriority="high"
                  className="h-full w-full object-cover object-[center_24%]"
                />
              </div>
            </div>

            {TECHNOLOGIES.map(({ label, Icon, color, position }) => (
              <span
                key={label}
                aria-label={label}
                className={`absolute ${position} inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#100a20]/90 px-3 py-2 text-xs font-medium text-gray-200 shadow-lg backdrop-blur-sm sm:px-3.5`}
              >
                <Icon aria-hidden="true" className={`${color} text-sm`} />
                <span>{label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
