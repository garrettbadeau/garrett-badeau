import Image from "next/image";
import Link from "next/link";
import { RiArrowRightUpLine } from "@remixicon/react";
import { caseStudies } from "./content";

export default function WorkCards() {
  return (
    <ul className="mt-8 grid gap-6 md:grid-cols-2">
      {caseStudies.map((study) => (
        <li
          key={study.name}
          className="rounded-md border border-slate-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)] sm:p-8"
        >
          <article>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              {study.logo ? (
                <Link
                  href={study.href}
                  aria-label={`Visit ${study.name}`}
                  className="shrink-0 rounded-md focus-ring"
                >
                  <Image
                    src={study.logo.src}
                    alt={`${study.name} logo`}
                    width={study.logo.width}
                    height={study.logo.height}
                    className={study.logo.className ?? "h-16 w-auto"}
                  />
                </Link>
              ) : null}
              <div>
                <Link
                  href={study.href}
                  className="inline-flex items-center gap-1.5 rounded-md text-lg font-semibold text-slate-900 hover:text-slate-700 focus-ring"
                >
                  {study.name}
                  <RiArrowRightUpLine size={16} aria-hidden="true" />
                </Link>
                <p className="text-sm font-medium text-slate-600">
                  {study.kind}
                </p>
              </div>
            </div>
            <h3 className="mt-4 text-xl font-semibold text-slate-900">
              {study.title}
            </h3>
            <p className="mt-3 leading-7 text-slate-700">{study.description}</p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-700">
              {study.details.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-700"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </article>
        </li>
      ))}
    </ul>
  );
}
