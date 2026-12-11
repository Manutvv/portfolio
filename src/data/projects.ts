export type Project = {
  title: string;
  tagline: string;
  context: string;
  description: string;
  highlights: string[];
  stack: string[];
  links?: { label: string; href: string }[];
  /** Path to a demo video in public/videos, shown in the card */
  video?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    title: "Route planning map",
    tagline: "Multi-stop routing on an interactive map",
    context: "Internship · CoreOrient · 2026",
    description:
      "A map app for planning rides with several stops. You add waypoints, the backend works out the route, and the result is drawn on the map together with existing rides and nearby bus stops.",
    highlights: [
      "Express API endpoint that builds a route through any number of waypoints",
      "React + Leaflet UI for adding, reordering and removing stops",
      "Rides loaded from SQLite and matched against a planned route",
      "Bus stops fetched from OpenStreetMap (Overpass) and shown only at useful zoom levels",
    ],
    stack: ["React", "Node.js", "Express", "SQLite", "Leaflet", "OpenStreetMap"],
    note: "Company code, so the repository is private.",
  },
  {
    title: "Agreed",
    tagline: "Contracts that everyone signs from their own phone",
    context: "Personal project · 2026",
    description:
      "Write down any agreement between people: selling a bike, renting out a flat, lending money or a car accident report. Everyone joins from their own phone with a one-time link or QR code, adds photos as evidence and signs. After that the contract is locked, and anyone in it can check that nothing was changed.",
    highlights: [
      "No accounts: each person gets a secret key, and the server only stores its SHA-256 hash",
      "Photos come from the live camera and are fingerprinted, so they can't be swapped later",
      "Each signature is tied to the exact content the person saw, and the contract locks when everyone has signed",
      "Tamper check that re-hashes every photo and signature",
      "Express + SQLite backend with automated API tests",
    ],
    stack: ["JavaScript", "Node.js", "Express", "SQLite", "Web Crypto"],
    links: [{ label: "Code", href: "https://github.com/Manutvv/agreed" }],
  },
  {
    title: "Hani Beauty & Hair",
    tagline: "Website and booking backend for a real hair salon",
    context: "Client project · Helsinki · 2026",
    description:
      "A multi-page website for a barber and hair salon in Töölö, Helsinki. Customers can browse services and prices, send a booking request, and leave a review that the owner approves before it goes public.",
    highlights: [
      "Express backend for booking requests and customer reviews",
      "Admin page where the owner approves or deletes reviews, protected by a token",
      "Price list kept as data, so prices are updated in one file",
      "Finnish / English language switch and a mobile menu",
      "Still works without the backend: the booking form falls back to a pre-filled email",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express"],
    note: "Client project, so the repository is private.",
  },
  {
    title: "Jarvis",
    tagline: "An always-on voice assistant for my laptop",
    context: "Personal project · 2026",
    description:
      "Say “Hey Jarvis” and ask for something. It listens, works out what to do with an AI model, does it on the computer, and answers out loud. It runs all the time as a background service and restarts itself if it crashes.",
    highlights: [
      "Wake word, voice activity detection and speech-to-text that run locally (openWakeWord, Whisper)",
      "Text-to-speech replies with Piper, which can be interrupted mid-sentence",
      "Tools for opening apps and files, taking screenshots, using the webcam and running commands",
      "Installable phone web app to talk to it from anywhere, with push notifications",
      "Command-line interface: chat, status, logs and a self-test that checks every part",
    ],
    stack: ["Python", "AI agents", "Whisper", "Piper TTS", "systemd", "Linux"],
  },
  {
    title: "Abstract",
    tagline: "A landing page built from scratch",
    context: "School project · Varia",
    description:
      "A help center landing page made with plain HTML and CSS, without frameworks, as practice in turning a design into a page.",
    highlights: ["Semantic HTML (header, main, footer)", "Hand-written CSS with Flexbox layouts", "SVG icons"],
    stack: ["HTML", "CSS"],
    links: [{ label: "View live", href: `${import.meta.env.BASE_URL}projects/abstract/` }],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React", "TypeScript", "JavaScript", "Svelte", "HTML", "CSS", "Tailwind"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "SQLite", "Python"] },
  { group: "Tools", items: ["Git", "GitHub", "Vite", "Linux", "Leaflet"] },
];
