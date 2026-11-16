"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiArrowRightUpLine,
} from "@remixicon/react";

type Slide = {
  name: string;
  href: string;
  kind: string;
  logo?: {
    src: string;
    width: number;
    height: number;
    className?: string;
    unoptimized?: boolean;
  };
  title: string;
  description: string;
  details: string[];
};

const slides: Slide[] = [
  {
    name: "K. Bellavance Land Works and Hauling",
    href: "https://bellavancelandworks.com/",
    kind: "Custom web application",
    logo: { src: "/bellavance-logo.png", width: 205, height: 87 },
    title: "Simpler reporting and field tracking",
    description:
      "K. Bellavance Land Works and Hauling needed a better way to track field work and handle reporting. I built a custom web application around how they actually operate. It is entering its fifth year of full-time production use.",
    details: [
      "Simplified reporting, compliance, billing, and day-to-day logistics.",
      "Cut down on administrative follow-up and manual reconciliation.",
    ],
  },
  {
    name: "Bellavance Trucking",
    href: "https://bellavancetrucking.com/",
    kind: "Data integration, dashboards, and reporting",
    logo: {
      src: "/bellavance-trucking-logo.png",
      width: 200,
      height: 71,
      className: "h-14 w-auto",
    },
    title: "One view of the business for complex decisions",
    description:
      "Bellavance Trucking's information lived in a variety of different systems. I used Airbyte to pull those data sources together in one place, then built dashboards and reports on top of it to support complex decision making.",
    details: [
      "Automated data pipelines with Airbyte replace pulling numbers together by hand.",
      "Dashboards and reports draw on every source at once, so decisions rest on the full picture.",
    ],
  },
  {
    name: "HealthPAL",
    href: "https://www.openrecordings.org/healthpal",
    kind: "Open Recordings \u00b7 Research Software \u00b7 Android \u00b7 iOS \u00b7 Web",
    logo: {
      src: "/open-recordings-logo.webp",
      width: 294,
      height: 232,
      className: "h-20 w-auto",
    },
    title: "Clinic visit recordings patients can actually use",
    description:
      "HealthPAL is a patient-centered application that lets patients and caregivers record and access easy-to-navigate recordings of clinic visits.",
    details: [
      "Rebuilt the spirit of a legacy application with a modern architecture and user experience.",
      "Supports compliance, security reporting, documentation, and research-site needs.",
      "Onboarding new studies and research sites with HealthPAL is now much faster and easier than before.",
    ],
  },
  {
    name: "MoodTriggers",
    href: "https://www.nicholasjacobson.com/project/mood-triggers/",
    kind: "Jacobson Lab \u00b7 Research software \u00b7 Android \u00b7 iOS \u00b7 Web",
    logo: {
      src: "/dartmouth-pine.svg",
      width: 45,
      height: 46,
      className: "h-14 w-auto",
      unoptimized: true,
    },
    title: "Behavioral health tools for research studies",
    description:
      "MoodTriggers is an Android and iOS application for identifying and managing anxiety and depression triggers using smartphone sensing and surveys.",
    details: [
      "Rebuilt the original MoodTriggers application with a modern architecture and user experience.",
      "Created a web-based dashboard for research teams to manage participants and view data.",
      "Onboarded multiple research studies with MoodTriggers and optimized the process for future studies.",
    ],
  },
];

export default function WorkCarousel() {
  const [index, setIndex] = useState(0);
  const last = slides.length - 1;
  const go = (i: number) => setIndex(i < 0 ? last : i > last ? 0 : i);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected work"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
      className="mt-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-4"
    >
      <div className="grid">
        {slides.map((slide, i) => (
          <article
            key={slide.name}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={i !== index}
            className={`col-start-1 row-start-1 rounded-md border border-slate-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)] transition-opacity duration-300 sm:p-8 ${
              i === index
                ? "opacity-100"
                : "pointer-events-none invisible opacity-0"
            }`}
          >
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              {slide.logo ? (
                <Link
                  href={slide.href}
                  aria-label={`Visit ${slide.name}`}
                  tabIndex={i === index ? 0 : -1}
                  className="shrink-0"
                >
                  <Image
                    src={slide.logo.src}
                    alt={`${slide.name} logo`}
                    unoptimized={slide.logo.unoptimized}
                    width={slide.logo.width}
                    height={slide.logo.height}
                    className={slide.logo.className ?? "h-16 w-auto"}
                  />
                </Link>
              ) : null}
              <div>
                <Link
                  href={slide.href}
                  tabIndex={i === index ? 0 : -1}
                  className="inline-flex items-center gap-1.5 text-lg font-semibold text-slate-950 hover:text-slate-700"
                >
                  {slide.name}
                  <RiArrowRightUpLine size={16} aria-hidden="true" />
                </Link>
                <p className="text-sm font-medium text-slate-600">
                  {slide.kind}
                </p>
              </div>
            </div>
            <h3 className="mt-2 text-2xl font-semibold tracking-normal text-neutral-950">
              {slide.title}
            </h3>
            <p className="mt-4 max-w-3xl leading-7 text-neutral-700">
              {slide.description}
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-neutral-700">
              {slide.details.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-700" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="flex gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.name}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show slide ${i + 1}: ${slide.name}`}
              aria-current={i === index}
              className={`h-2.5 rounded-full transition-all ${
                i === index
                  ? "w-8 bg-slate-900"
                  : "w-2.5 bg-slate-300 hover:bg-slate-500"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous slide"
            className="rounded-md border border-slate-300 bg-white p-2 text-slate-900 hover:bg-slate-100"
          >
            <RiArrowLeftSLine size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next slide"
            className="rounded-md border border-slate-300 bg-white p-2 text-slate-900 hover:bg-slate-100"
          >
            <RiArrowRightSLine size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
