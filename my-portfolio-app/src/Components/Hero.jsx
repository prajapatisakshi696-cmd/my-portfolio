import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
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

const PHRASES = [
  "Full Stack Web Developer",
  "MERN Stack Developer",
  "React Developer",
];

const EMAIL = "sakshiprajapati696@gmail.com";
const GITHUB_URL = "https://github.com/prajapatisakshi696-cmd";
const LINKEDIN_URL = "https://www.linkedin.com/in/sakshi-rodhia";
const RESUME_URL = "/Sakshi_Resume(full stack developer).pdf";
const PHOTO_URL = "/Profile.jpg";
// true  -> photo has a white background (blended into the purple card)
// false -> you use a transparent PNG (set PHOTO_URL to "/profile.png")
const PHOTO_HAS_WHITE_BG = true;

// Small glass bubbles placed around the photo card (top, right, bottom, left)
// const PHOTO_BUBBLES = [
//   { cls: "-top-7 left-8", size: 40 },
//   { cls: "-top-3 right-16", size: 20 },
//   { cls: "-right-5 top-[38%] sm:-right-9", size: 54 },
//   { cls: "-right-2 bottom-12", size: 24 },
//   { cls: "-bottom-7 right-14", size: 44 },
//   { cls: "-bottom-3 left-16", size: 22 },
//   { cls: "-left-5 top-[14%] sm:-left-8", size: 46 },
//   { cls: "-left-3 top-[58%] sm:-left-6", size: 26 },
// ];
// const BUBBLE_BG =
//   "radial-gradient(circle at 30% 28%, rgba(233,213,255,0.45), rgba(139,92,246,0.16) 55%, rgba(124,58,237,0.05) 100%)";

const SOCIALS = [
  { href: GITHUB_URL, label: "GitHub profile", Icon: FaGithub, external: true },
  { href: LINKEDIN_URL, label: "LinkedIn profile", Icon: FaLinkedin, external: true },
  { href: `mailto:${EMAIL}`, label: "Email me", Icon: FaEnvelope },
];

function useTypewriter(phrases, typeSpeed = 90, deleteSpeed = 45, pause = 1400) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(phrases[0]);
      return undefined;
    }

    const current = phrases[index];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % phrases.length);
    } else {
      timeout = setTimeout(
        () =>
          setText(
            deleting
              ? current.substring(0, text.length - 1)
              : current.substring(0, text.length + 1)
          ),
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, phrases, typeSpeed, deleteSpeed, pause]);

  return text;
}

export default function Hero() {
  const root = useRef(null);
  const text = useTypewriter(PHRASES);
  const [imgFailed, setImgFailed] = useState(false);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Intro sequence
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-hero='item']", {
          opacity: 0,
          y: 32,
          duration: 0.8,
          stagger: 0.12,
        }).from(
          "[data-hero='photo']",
          { opacity: 0, scale: 0.88, duration: 1, ease: "back.out(1.4)" },
          0.2
        );

        // A restrained ambient drift keeps the hero alive without competing
        // with the introduction or the project links.
        gsap.to("[data-hero='orb-a']", {
          x: 18, y: 12, duration: 12, ease: "sine.inOut", yoyo: true, repeat: -1,
        });
        gsap.to("[data-hero='orb-b']", {
          x: -14, y: -16, duration: 15, ease: "sine.inOut", yoyo: true, repeat: -1,
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="home"
      ref={root}
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32 text-white"
    >
      {/* Subtle ambient glows behind the hero content. */}
      <div data-hero="orb-a" aria-hidden="true" className="pointer-events-none absolute -left-24 top-20 h-96 w-96 rounded-full bg-purple-700/25 blur-3xl" />
      <div data-hero="orb-b" aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-fuchsia-700/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-40 h-80 w-[30rem] rounded-[50%] bg-gradient-to-tr from-purple-900/40 to-transparent blur-2xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        {/* LEFT */}
        <div>
          <span
            data-hero="item"
            className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-white/5 px-3.5 py-1 text-xs text-purple-100 backdrop-blur sm:text-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            Available for Opportunities
          </span>

          <h1
            data-hero="item"
            className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl"
          >
            Hi, I&apos;m{" "}
            <span className="whitespace-nowrap bg-gradient-to-r from-violet-400 via-purple-500 to-fuchsia-500 bg-clip-text text-transparent">
              Sakshi Prajapati
            </span>
          </h1>

          <h2
            data-hero="item"
            className="mt-4 flex h-8 items-center gap-3 text-lg font-semibold text-gray-100 sm:text-xl"
            aria-label="Full Stack Web Developer"
          >
            <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-purple-400" />
            <span aria-hidden="true">{text}</span>
            <span className="sr-only">Full Stack Web Developer</span>
            <span aria-hidden="true" className="-ml-2 animate-pulse text-fuchsia-500">|</span>
            <span aria-hidden="true" className="h-px w-8 bg-gradient-to-l from-transparent to-purple-400" />
          </h2>

          <p data-hero="item" className="mt-5 max-w-md text-base leading-relaxed text-gray-400 sm:text-[17px]">
           I'm a Full Stack Developer specializing in React.js, Node.js, Express.js, and MongoDB. I build responsive web applications, develop REST APIs, implement authentication, and work with database integration to create practical, user-focused solutions.
          </p>

          <div data-hero="item" className="mt-7 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-2.5 text-sm font-medium shadow-lg shadow-purple-900/50 transition hover:shadow-purple-600/60 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
            >
              View My Projects
              <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={RESUME_URL}
              download
              className="inline-flex items-center gap-2 rounded-full border border-purple-400/60 bg-white/5 px-6 py-2.5 text-sm font-medium shadow-[0_0_18px_rgba(168,85,247,0.25)] backdrop-blur transition hover:border-purple-300 hover:text-purple-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
            >
              <FaDownload className="text-xs" />
              Download Resume
            </a>
          </div>

          <div data-hero="item" className="mt-6 flex gap-3">
            {SOCIALS.map(({ href, label, Icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-gray-300 transition hover:border-purple-400/60 hover:text-white hover:shadow-[0_0_16px_rgba(168,85,247,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex justify-center lg:justify-end">
          <div data-hero="visual" className="relative w-full max-w-[29rem] px-3 pb-10 pt-8 sm:px-5">
            <div aria-hidden="true" className="absolute inset-8 rounded-full bg-purple-600/20 blur-3xl" />
            <div className="relative rounded-[2.5rem] bg-gradient-to-br from-violet-600 via-fuchsia-500 to-purple-700 p-[5px] shadow-[0_25px_90px_-30px_rgba(168,85,247,0.75)]">
              <div className="rounded-[2.2rem] bg-[#0b0718] p-5 sm:p-7">
                <div className="overflow-hidden rounded-2xl border border-purple-400/20 bg-gradient-to-br from-[#21143c] to-[#100a20] shadow-2xl shadow-purple-950/60">
                  <div className="flex items-center gap-2 border-b border-white/5 px-5 py-4">
                    <span className="h-3 w-3 rounded-full bg-red-500" />
                    <span className="h-3 w-3 rounded-full bg-amber-400" />
                    <span className="h-3 w-3 rounded-full bg-green-500" />
                    <span className="ml-auto font-mono text-[10px] text-purple-300/50">portfolio.jsx</span>
                  </div>
                  <div className="grid grid-cols-[minmax(0,1fr)_7rem] items-center gap-4 px-5 py-6 sm:px-6 sm:py-7">
                    <div aria-hidden="true" className="space-y-4 overflow-hidden">
                      <div className="font-mono text-xs text-purple-300/60">&lt;Developer /&gt;</div>
                      <div className="flex gap-1.5"><span className="h-2 w-16 shrink-0 rounded-full bg-fuchsia-400" /><span className="h-2 w-24 shrink-0 rounded-full bg-indigo-400" /></div>
                      <div className="flex gap-1.5 pl-3"><span className="h-2 w-20 shrink-0 rounded-full bg-fuchsia-500" /><span className="h-2 w-12 shrink-0 rounded-full bg-emerald-400" /></div>
                      <div className="flex gap-1.5 pl-3"><span className="h-2 w-14 shrink-0 rounded-full bg-indigo-400" /><span className="h-2 w-20 shrink-0 rounded-full bg-purple-400" /></div>
                      <div className="flex gap-1.5 pl-3"><span className="h-2 w-24 shrink-0 rounded-full bg-emerald-400" /><span className="h-2 w-12 shrink-0 rounded-full bg-fuchsia-400" /></div>
                      <div className="flex gap-1.5 pt-1"><span className="h-2 w-12 shrink-0 rounded-full bg-purple-400" /><span className="h-2 w-16 shrink-0 rounded-full bg-indigo-400" /></div>
                    </div>
                    <div className="overflow-hidden rounded-xl border border-purple-300/30 bg-violet-300 shadow-lg shadow-purple-950/40">
                      <img
                        src="/Profile.jpeg"
                        alt="Sakshi Prajapati"
                        width="224"
                        height="280"
                        fetchpriority="high"
                        className="aspect-[4/5] h-full w-full object-cover object-top mix-blend-multiply"
                      />
                    </div>
                  </div>
                </div>
                <div aria-hidden="true" className="mx-auto mt-5 h-5 w-[88%] rounded-b-xl border-x border-b border-purple-400/20 bg-gradient-to-b from-[#251443] to-[#100a20]" />
                <div aria-hidden="true" className="mx-auto -mt-5 h-1.5 w-16 rounded-full bg-purple-400/30" />
              </div>
            </div>
            <span className="absolute left-0 top-12 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-[#100a20] px-3 py-2 text-xs font-semibold text-gray-200 shadow-xl"><FaReact className="text-cyan-300" /> React</span>
            <span className="absolute -right-1 top-[43%] inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-[#100a20] px-3 py-2 text-xs font-semibold text-gray-200 shadow-xl"><FaNodeJs className="text-green-400" /> Node.js</span>
            <span className="absolute bottom-16 left-0 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-[#100a20] px-3 py-2 text-xs font-semibold text-gray-200 shadow-xl"><SiMongodb className="text-green-400" /> MongoDB</span>
            <span className="absolute bottom-1 right-2 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-[#100a20] px-3 py-2 text-xs font-semibold text-gray-200 shadow-xl"><SiNextdotjs className="text-white" /> Next.js</span>
            <p className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap font-serif text-lg font-bold italic text-purple-300">Dream · Code · Grow</p>
          </div>
        </div>
      </div>
    </section>
  );
}
