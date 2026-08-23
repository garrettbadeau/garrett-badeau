import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  GitBranch,
  Mail,
} from "lucide-react";

type Project = {
  title: string;
  kicker: string;
  description: string;
  details: string[];
  tags: string[];
  href?: string;
  links?: {
    label: string;
    href: string;
  }[];
};

type Patent = {
  title: string;
  status: string;
  description: string;
  href: string;
};

const projects: Project[] = [
  {
    title: "GB Consulting",
    kicker: "Founder, software engineer",
    description:
      "Created a custom web application for a local landworks business to improve reporting and field-based work tracking.",
    details: [
      "The product is entering its fifth year of full-time production use.",
      "Simplified tracking for reporting, compliance, billing, and day-to-day logistics.",
      "Helped the client spend fewer resources on administrative follow-up and manual reconciliation.",
    ],
    tags: ["Python", "React", "AWS", "Flask", "MySQL"],
  },
  {
    title: "Office Hours",
    kicker: "Marketplace product engineering",
    description:
      "Contributed to Office Hours as part of a small engineering team building a marketplace for expert consultations.",
    details: [
      "Worked across transcriptions, calendar integrations, billing, screeners, surveys, and on-call operations.",
      "Helped support platform workflows for expert discovery, consultation logistics, compliance, and payments.",
      "Created a Chrome extension and introduced message-processing workflows for asynchronous platform tasks.",
    ],
    tags: ["Typescript", "NextJS", "Mongo", "AWS", "Node.js", "Elastic Search"],
    href: "https://officehours.com",
  },
  {
    title: "MoodTriggers and HealthPAL",
    kicker: "Dartmouth College research software",
    description:
      "Ongoing work with Nicholas Jacobson, Paul Barr, and Dartmouth teams on behavioral health and patient-facing research tools.",
    details: [
      "Creates iOS and Android releases for passive sensing and behavioral health intervention applications.",
      "Maintains multiple Mood Triggers releases across different research studies.",
      "Supports compliance, security reporting, documentation, data validation, and research-site needs.",
    ],
    tags: [
      "Flutter",
      "Android",
      "iOS",
      "React",
      "Node.js",
      "GCP",
      "AWS",
      "Postgres",
      "Firebase",
    ],
    links: [
      {
        label: "Jacobson Lab",
        href: "https://www.nicholasjacobson.com/",
      },
      {
        label: "Open Recordings",
        href: "https://www.openrecordings.org/healthpal",
      },
    ],
  },
  {
    title: "Alejandra Martinez, PhD",
    kicker: "Academic website",
    description:
      "Built and supported a clear bilingual research website for Alejandra Martinez's academic work.",
    details: [
      "The site presents research interests, current work at Dartmouth, publications, and contact information.",
      "The design prioritizes readability, professional credibility, and simple ongoing maintenance.",
    ],
    tags: ["React", "Tex", "Firebase"],
    href: "https://alejandra-martinez.com",
  },
];

const patents: Patent[] = [
  {
    title: "Demographic prediction using aggregated labeled data",
    status: "U.S. Patent 11,232,473, issued Jan. 25, 2022",
    description:
      "Contributing inventor on systems for predicting demographics from aggregated audit data rather than request-level labels.",
    href: "https://patents.google.com/patent/US11232473B2/en",
  },
  {
    title:
      "Systems and methods for optimization of data element utilization according to multi-touch attribution",
    status: "U.S. Patent 11,893,602, issued Feb. 6, 2024",
    description:
      "Contributing inventor on systems for optimizing distribution of data elements using event tracking, ROI forecasting, and multi-touch attribution signals.",
    href: "https://patents.google.com/patent/US11893602B2/en",
  },
  {
    title: "Ad serving with multiple goals using constraint error minimization",
    status: "U.S. Patent 12,062,070, issued Aug. 13, 2024",
    description:
      "Contributing inventor on ad-serving systems that convert campaign constraints into optimizable errors across pacing, viewability, and related goals.",
    href: "https://patents.google.com/patent/US12062070B2/en",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="border-b border-slate-200 bg-white text-slate-900">
        <div className="mx-auto max-w-6xl px-5 py-9 text-center sm:py-10">
          <div className="mx-auto max-w-2xl">
            <h1 className="text-5xl font-semibold leading-[1.02] tracking-normal sm:text-7xl">
              Garrett Badeau
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-slate-700">
              Software for practical products and research
            </p>
            <p className="mx-auto mt-2 max-w-xl text-base leading-7 text-slate-600">
              Serving the Upper Valley and Central VT
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="mailto:garrett.badeau@gmail.com"
                className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-slate-700"
              >
                <Mail size={17} aria-hidden="true" />
                Contact
              </Link>
              <Link
                href="#work"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-3 text-sm font-medium text-slate-900 hover:bg-slate-100"
              >
                <BriefcaseBusiness size={17} aria-hidden="true" />
                See work
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-slate-900">
        <div className="mx-auto max-w-4xl space-y-4 px-5 py-10 text-lg leading-8 text-slate-300">
          <p>
            I have built software across advertising technology, two-sided marketplaces,
            lead generation, data pipelines, logistics, and mobile applications. My
            experience spans large companies, startups, small businesses, and research
            teams.
          </p>
          <p>
            I began my career in ad technology at Verizon, where I contributed to patented
            systems for multi-touch attribution and optimization. I later built a custom web
            application for a local business, then joined{" "}
            <Link
              href="https://officehours.com"
              className="font-medium text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
            >
              Office Hours
            </Link>{" "}
            as its third full-time engineering hire, working across nearly every part of
            the expert-consultation marketplace.
          </p>
          <p>
            I currently work at Dartmouth College&apos;s{" "}
            <Link
              href="https://c4tbh.org"
              className="font-medium text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
            >
              Center for Technology and Behavioral Health
            </Link>{" "}
            supporting research software for behavioral health and patient-facing studies.
            I am comfortable owning ambiguous technical work independently—from
            understanding the problem and choosing a practical approach to building the
            system and staying close to the operational details after launch.
          </p>
        </div>
      </section>

      <section className="bg-gradient-to-b from-slate-50 via-slate-700 to-slate-900 text-slate-300" id="work">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="mb-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-800">
                Selected work
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="rounded-md border border-slate-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.16)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-700">{project.kicker}</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-normal text-neutral-950">
                      {project.title}
                    </h3>
                  </div>
                  {project.href ? (
                    <Link
                      href={project.href}
                      aria-label={`Open ${project.title}`}
                      className="rounded-md border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                    >
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
                <p className="mt-4 leading-7 text-neutral-700">{project.description}</p>
                {project.links ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                      >
                        {link.label}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                ) : null}
                <ul className="mt-5 space-y-3 text-sm leading-6 text-neutral-700">
                  {project.details.map((detail) => (
                    <li key={detail} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-700" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2 border-t border-black/10 pt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-gradient-to-b from-slate-50 via-slate-700 to-slate-900 text-slate-300" id="patents">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="mb-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-800">
                Patents
              </p>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {patents.map((patent) => (
              <article
                key={patent.title}
                className="rounded-md border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.12)]"
              >
                <h3 className="text-xl font-semibold tracking-normal text-slate-950">
                  {patent.title}
                </h3>
                <p className="mt-3 text-sm font-medium text-neutral-600">{patent.status}</p>
                <p className="mt-4 leading-7 text-neutral-700">{patent.description}</p>
                <Link
                  href={patent.href}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900"
                >
                  Patent record
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-slate-50 via-slate-700 to-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <article>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-800">
              Research software
            </p>
          </article>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-md border border-white/10 bg-white p-5 text-slate-700">
              <h3 className="font-semibold text-slate-950">HealthPAL</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-700">
                HealthPAL is a patient-centered application for patients and caregivers to
                record and access easy-to-navigate recordings of clinic visits.
              </p>
            </div>
            <div className="rounded-md border border-white/10 bg-white p-5 text-slate-700">
              <h3 className="font-semibold text-slate-950">MoodTriggers</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-700">
                Mood Triggers is an Android and iOS application for identifying and
                managing anxiety and depression triggers using smartphone sensing,
                EMA, EMI, and personalized feedback.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white text-black" id="contact">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-700">
              Available for new projects
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-normal">
              How can I help you solve your business challenges in Central VT and the Upper Valley?
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-700">
              Product engineering, research software, infrastructure, technical planning,
              and focused consulting are all good fits.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="mailto:garrett.badeau@gmail.com"
              className="inline-flex items-center gap-2 rounded-md bg-black px-4 py-3 text-sm font-medium text-white hover:bg-slate-800"
            >
              <Mail size={17} aria-hidden="true" />
              Email Garrett
            </Link>
            <Link
              href="https://github.com/garrettbadeau"
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-3 text-sm font-medium text-black hover:bg-slate-100"
            >
              <GitBranch size={17} aria-hidden="true" />
              GitHub
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
