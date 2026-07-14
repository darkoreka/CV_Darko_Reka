"use client";

import { useState } from "react";

const focusItems = [
  "Next.js",
  "React",
  "JavaScript",
  "CSS",
  "Tailwind",
  "HTML",
];

export function About() {
  const [isToolkitOpen, setIsToolkitOpen] = useState(false);

  return (
    <section
      id="about"
      className="flex justify-center bg-[#eeeeeb] px-4 py-16 text-black dark:bg-[#eeeeeb] dark:text-black md:py-24"
    >
      <article className="container max-w-[1120px]">
        <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.22em] text-black/55">
              About / personal profile
            </p>
            <h2 className="text-5xl font-black leading-none text-[#202020] sm:text-6xl lg:text-8xl">
              About Me
            </h2>
          </div>
          <div className="hidden border border-[#c8c8c2] bg-white px-5 py-4 font-mono text-xs uppercase tracking-[0.18em] text-black/60 md:block">
            Building engaging interfaces
          </div>
        </div>

        <div className="overflow-hidden border border-[#c8c8c2] bg-[#dededa] shadow-[0_28px_90px_rgba(20,20,20,0.14)]">
          <div className="grid min-h-12 grid-cols-[1fr_auto] border-b border-[#c8c8c2] bg-[#e9e9e6] md:grid-cols-[260px_1fr_180px]">
            <div className="flex items-center gap-3 border-r border-[#c8c8c2] px-4 py-3">
              <span className="grid size-7 place-items-center border-2 border-[#ff6a1a] text-[10px] font-black text-[#ff6a1a]">
                DRK
              </span>
              <div className="leading-none">
                <p className="text-[10px] font-bold uppercase">Portfolio</p>
                <p className="font-mono text-xs uppercase tracking-[0.16em]">
                  Profile
                </p>
              </div>
            </div>
            <div className="hidden items-center justify-center px-6 font-mono text-[10px] uppercase tracking-[0.18em] text-black/60 md:flex">
              Frontend / Fullstack growth / AI-driven web apps
            </div>
            <div className="flex items-center justify-end px-4 py-3 md:border-l md:border-[#c8c8c2]">
              <span className="bg-[#ff6a1a] px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                Available
              </span>
            </div>
          </div>

          <div className="relative grid min-h-[560px] overflow-hidden bg-[linear-gradient(#c5c5c0_1px,transparent_1px),linear-gradient(90deg,#c5c5c0_1px,transparent_1px)] bg-[size:25%_180px,25%_180px] lg:grid-cols-[1fr_380px]">
            <div className="absolute left-5 top-5 grid size-7 place-items-center border border-[#b8b8b4] text-sm text-black/40">
              x
            </div>
            <div className="absolute right-5 top-5 size-2.5 bg-[#ff6a1a]" />
            <div className="absolute left-5 bottom-5 size-2.5 bg-[#ff6a1a]" />
            <div className="absolute right-5 bottom-5 size-2.5 bg-[#ff6a1a]" />

            <div className="relative z-10 flex flex-col justify-center px-6 py-20 md:px-10 lg:px-12">
              <p className="mb-8 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-black/50">
                Backing thoughtful web experiences
              </p>
              <div className="max-w-[680px] space-y-6 text-xl leading-9 text-black md:text-2xl md:leading-10">
                <p>
                  I&apos;m a frontend developer with experience in Next.js,
                  React, JavaScript, CSS, Tailwind and HTML. Currently expanding
                  my knowledge in fullstack development and AI-driven web
                  applications.
                </p>
                <p>
                  Passionate about creating seamless and visually appealing user
                  interfaces that enhance user experiences.
                </p>
              </div>
            </div>

            <aside className="relative z-10 border-t border-[#c8c8c2] bg-[#eeeeeb] lg:border-l lg:border-t-0">
              <button
                type="button"
                className="flex w-full items-center justify-between border-b border-[#c8c8c2] px-5 py-4 text-left font-mono text-xs uppercase tracking-[0.18em] text-black/60 transition-colors hover:bg-white hover:text-black"
                aria-expanded={isToolkitOpen}
                onClick={() => setIsToolkitOpen((current) => !current)}
              >
                <span>Toolkit</span>
                <span className="text-base text-[#ff6a1a]">
                  {isToolkitOpen ? "-" : "+"}
                </span>
              </button>
              <div
                className={`overflow-hidden transition-[max-height,opacity] duration-500 ease-out ${isToolkitOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"}`}
              >
                <div className="grid grid-cols-2">
                  {focusItems.map((item) => (
                    <div
                      key={item}
                      className="flex min-h-24 items-center justify-center border-b border-r border-[#c8c8c2] px-4 text-center font-mono text-sm font-black uppercase"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-5">
                <div className="border border-black bg-black p-4 text-white">
                  <div className="mb-8 flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
                    <span>Focus</span>
                    <span>UI</span>
                  </div>
                  <p className="font-mono text-3xl font-black uppercase leading-none">
                    Fullstack in progress
                  </p>
                </div>
              </div>
            </aside>

            <p className="pointer-events-none absolute bottom-8 left-6 right-6 hidden overflow-hidden whitespace-nowrap font-mono text-8xl font-black uppercase leading-none text-black/[0.04] md:block lg:text-9xl">
              Developer
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}
