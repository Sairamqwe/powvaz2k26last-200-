/** Static content for the POWVAZ 2K26 symposium site. */

export const SITE = {
  name: "POWVAZ",
  year: "2K26",
  edition: "2.0",
  eventDate: "17 September 2026",
  eventDateISO: "2026-09-17",

  /** registration deadline — IST */
  deadline: "2026-09-13T12:30:00+05:30",
  deadlineLabel: "13 Sep 2026 · 12:30 PM IST",

  venue: "P.A. College of Engg. & Tech, Puliampatti, Pollachi",
  venueFull: "P.A. College of Engineering and Technology, Puliampatti, Pollachi",

  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=P.A.+College+of+Engineering+and+Technology%2C+Palladam+Road%2C+Puliampatti%2C+Pollachi%2C+Tamil+Nadu+642002",

  mapDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=P.A.+College+of+Engineering+and+Technology%2C+Palladam+Road%2C+Puliampatti%2C+Pollachi%2C+Tamil+Nadu+642002",

  googleSearchUrl:
    "https://www.google.com/search?q=P.A.+College+of+Engineering+and+Technology+Pollachi+Puliampatti",

  googleCalendarUrl:
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=POWVAZ+2K26+%E2%80%93+National+Level+Technical+Symposium&dates=20260917T033000Z/20260917T113000Z&details=National+Level+Technical+Symposium+organized+by+the+Department+of+Electrical+%26+Electronics+Engineering%2C+P.A.+College+of+Engineering+%26+Technology%2C+Puliampatti%2C+Pollachi.&location=P.A.+College+of+Engineering+and+Technology%2C+Palladam+Road%2C+Puliampatti%2C+Pollachi%2C+Tamil+Nadu+642002",

  department: "Department of Electrical & Electronics Engineering",
  association: "Association of EEE",
  fee: 200,
  upiId: "muthumani040406@okhdfcbank",
  payee: "Muthuvel M",
} as const;

export type EventItem = {
  id: string;
  title: string;
  icon: "book" | "cpu" | "brain" | "zap" | "gamepad";
  subtitle: string;
  description: string;
  highlight?: boolean;
  tag: string;
  category: "technical" | "non-technical";
};

/** The two "key" events — selecting either (or both) unlocks everything else. */
export const PRIMARY_TECH_EVENTS: EventItem[] = [
  {
    id: "paper-presentation",
    title: "Paper Presentation",
    icon: "book",
    subtitle:
      "Showcase your innovative ideas, research and technical knowledge.",
    description:
      "Present your ideas and technical findings with confidence. A stage for research, innovation and engineering thinking.",
    tag: "Max 2 participants",
    category: "technical",
  },
  {
    id: "project-expo",
    title: "Project Expo",
    icon: "cpu",
    subtitle:
      "Exhibit your innovative projects and demonstrate your engineering skills.",
    description:
      "Display your working models, explain your solution, and interact with faculty and fellow participants.",
    highlight: true,
    tag: "Team of 1 – 4",
    category: "technical",
  },
];

/** Still technical events, but locked until a primary event above is selected. */
export const SECONDARY_TECH_EVENTS: EventItem[] = [
  {
    id: "technical-quiz",
    title: "Technical Quiz",
    icon: "brain",
    subtitle:
      "Test your technical knowledge, speed and problem-solving ability.",
    description:
      "A fast and exciting challenge covering engineering basics, current trends and technical awareness.",
    tag: "Rapid round",
    category: "technical",
  },
  {
    id: "circuit-debugging",
    title: "Circuit Debugging",
    icon: "zap",
    subtitle:
      "Find the fault. Analyze the circuit. Fix it. Prove your skills!",
    description:
      "A practical event to identify faults, study the circuit path and solve problems under pressure.",
    tag: "Hands-on",
    category: "technical",
  },
];

/** A single plain non-technical add-on, unlocked the same way as the secondary events. */
export const FUN_EVENTS: EventItem[] = [
  {
    id: "fun-events",
    title: "Fun Events",
    icon: "gamepad",
    subtitle:
      "A relaxed, non-technical break to enjoy with your friends.",
    description:
      "Optional non-technical add-on — games, mini challenges and light fun rounds between the technical events.",
    tag: "Non-technical",
    category: "non-technical",
  },
];

export const TECHNICAL_EVENTS: EventItem[] = [
  ...PRIMARY_TECH_EVENTS,
  ...SECONDARY_TECH_EVENTS,
];

export const NON_TECHNICAL_EVENTS: EventItem[] = [...FUN_EVENTS];

export const EVENTS: EventItem[] = [
  ...TECHNICAL_EVENTS,
  ...NON_TECHNICAL_EVENTS,
];

export const FACULTY = [
  {
    name: "Mr. A. Kuppuswamy",
    role: "Assistant Professor, EEE",
    phone: "90039 85664",
  },
  {
    name: "Mr. M. Vigneshkumar",
    role: "Assistant Professor, EEE",
    phone: "98429 86866",
  },
];

export const STUDENTS = [
  {
    name: "Bharath V",
    initials: "BV",
    role: "Secretary",
    phone: "94873 18295",
    photo: "/images/Bharath.jpeg",
  },
  {
    name: "Muthuvel M",
    initials: "MM",
    role: "Additional Secretary",
    phone: "86104 56586",
    photo: "/images/muthuvel.jpeg",
  },
  {
    name: "Suba Gita A",
    initials: "SG",
    role: "Student Coordinator",
    phone: "90439 44699",
    photo: "/images/suba.jpeg",
  },
];

export const DEPARTMENTS = [
  "EEE",
  "ECE",
  "CSE",
  "IT",
  "MECH",
  "CIVIL",
  "OTHER",
] as const;

export const YEARS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
] as const;