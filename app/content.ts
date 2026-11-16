export type CaseStudy = {
  name: string;
  href: string;
  kind: string;
  logo?: {
    src: string;
    width: number;
    height: number;
    className?: string;
  };
  title: string;
  description: string;
  details: string[];
};

export const caseStudies: CaseStudy[] = [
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

export const services = [
  {
    icon: "search",
    title: "Find the right solution",
    body: "There are a lot of tools, vendors, and consultants out there. I help you cut through the noise and identify what actually fits your business.",
  },
  {
    icon: "compass",
    title: "Evaluate with an honest second opinion",
    body: "I review proposals, quotes, and products on your behalf, with no commissions and no agenda other than what is best for you.",
  },
  {
    icon: "tools",
    title: "Build custom only when it makes sense",
    body: "Often an existing product is the right answer. When it isn't, I can design and build something tailored to how your business works.",
  },
] as const;

export const workingTogether = [
  "A person who knows your business and systems.",
  "Recommendations that fit your budget and your business.",
  "Plain-language advice, so you can make confident decisions.",
  "Someone to stay involved after the problem is solved.",
];
