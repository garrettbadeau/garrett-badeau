import Image from "next/image";
import Link from "next/link";
import WorkCarousel from "./WorkCarousel";
import {
  RiCompassLine,
  RiGitBranchLine,
  RiMailLine,
  RiPhoneLine,
  RiSearchLine,
  RiToolsLine,
} from "@remixicon/react";

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="border-b border-slate-200 bg-white text-slate-900">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 md:grid-cols-[auto_1fr] md:gap-12 md:py-16">
          <Image
            src="/garrett.webp"
            alt="Portrait of Garrett Badeau"
            width={640}
            height={698}
            priority
            className="h-64 w-64 rounded-md object-cover shadow-[0_24px_60px_rgba(15,23,42,0.18)] sm:h-60 sm:w-60"
          />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-600">
              Garrett Badeau &middot; Serving Vermont and New Hampshire
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-normal sm:text-2xl">
              Technology you can trust. A person you can call.
            </h1>
            <p className="mt-5 max-w-xl text-md leading-8 text-slate-700">
              I help Vermont and New Hampshire businesses solve their technology
              problems, from choosing the right tools to building custom
              software.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="mailto:garrett.badeau@gmail.com"
                className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-slate-700"
              >
                <RiMailLine size={17} aria-hidden="true" />
                Contact
              </Link>
              <Link
                href="#work"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-3 text-sm font-medium text-slate-900 hover:bg-slate-100"
              >
                See work
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-slate-900">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="max-w-3xl text-2xl font-semibold tracking-normal text-white">
            No technology person on staff? Not sure who to trust?
          </h2>
          <p className="mt-4 max-w-3xl text-md leading-8 text-slate-300">
            Many businesses don&apos;t have anyone in-house to turn to, or
            someone they can rely on for straight answers. I fill that role: I
            help you find and evaluate solutions, including custom options if
            that&apos;s what makes sense.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-md border border-white/10 bg-white p-6 text-slate-700">
              <RiSearchLine
                size={24}
                className="text-slate-900"
                aria-hidden="true"
              />
              <h3 className="mt-4 text-md font-semibold text-slate-950">
                Find the right solution
              </h3>
              <p className="mt-2 text-sm leading-6 text-neutral-700">
                There are a lot of tools, vendors, and consultants out there. I
                help you cut through the noise and identify what actually fits
                your business.
              </p>
            </div>
            <div className="rounded-md border border-white/10 bg-white p-6 text-slate-700">
              <RiCompassLine
                size={24}
                className="text-slate-900"
                aria-hidden="true"
              />
              <h3 className="mt-4 text-md font-semibold text-slate-950">
                Evaluate with an honest second opinion
              </h3>
              <p className="mt-2 text-sm leading-6 text-neutral-700">
                I review proposals, quotes, and products on your behalf, with no
                commissions and no agenda other than what is best for you.
              </p>
            </div>
            <div className="rounded-md border border-white/10 bg-white p-6 text-slate-700">
              <RiToolsLine
                size={24}
                className="text-slate-900"
                aria-hidden="true"
              />
              <h3 className="mt-4 text-md font-semibold text-slate-950">
                Build custom only when it makes sense
              </h3>
              <p className="mt-2 text-sm leading-6 text-neutral-700">
                Often an existing product is the right answer. When it
                isn&apos;t, I can design and build something tailored to how
                your business works.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white text-slate-900">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-600">
              Working together
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-normal">
              Someone you can call or email, who puts your work first
            </h2>
            <p className="mt-4 leading-7 text-slate-700">
              When you work with me, you get a direct line to the person doing
              the work. No account managers, no ticket numbers.
            </p>
          </div>
          <ul className="space-y-4">
            <li className="flex gap-3 leading-7 text-slate-700">
              <RiPhoneLine
                size={18}
                className="mt-1.5 shrink-0 text-slate-900"
                aria-hidden="true"
              />
              <span>A person who knows your business and systems.</span>
            </li>
            <li className="flex gap-3 leading-7 text-slate-700">
              <RiPhoneLine
                size={18}
                className="mt-1.5 shrink-0 text-slate-900"
                aria-hidden="true"
              />
              <span>
                Recommendations that fit your budget and your business.
              </span>
            </li>
            <li className="flex gap-3 leading-7 text-slate-700">
              <RiPhoneLine
                size={18}
                className="mt-1.5 shrink-0 text-slate-900"
                aria-hidden="true"
              />
              <span>
                Plain-language advice, so you can make confident decisions.
              </span>
            </li>
            <li className="flex gap-3 leading-7 text-slate-700">
              <RiPhoneLine
                size={18}
                className="mt-1.5 shrink-0 text-slate-900"
                aria-hidden="true"
              />
              <span>Someone to stay involved after the problem is solved.</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-slate-50 text-slate-900" id="work">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-600">
            Selected work
          </p>
          <WorkCarousel />
        </div>
      </section>

      <section
        className="border-t border-slate-200 bg-white text-black"
        id="contact"
      >
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-700">
              Available for new projects
            </p>
            <h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-normal">
              What technology problem can I help you solve?
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-700">
              Serving businesses across Vermont and New Hampshire. Send a quick
              note and we can talk through what you&apos;re facing.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="mailto:garrett.badeau@gmail.com"
              className="inline-flex items-center gap-2 rounded-md bg-black px-4 py-3 text-sm font-medium text-white hover:bg-slate-800"
            >
              <RiMailLine size={17} aria-hidden="true" />
              Email Garrett
            </Link>
            <Link
              href="https://github.com/garrettbadeau"
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-3 text-sm font-medium text-black hover:bg-slate-100"
            >
              <RiGitBranchLine size={17} aria-hidden="true" />
              GitHub
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
