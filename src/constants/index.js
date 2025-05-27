import project1 from "../assets/projects/project1.png";
import project3 from "../assets/projects/project2.png";
import project2 from "../assets/projects/project3.png";


export const EXPERIENCES = [
  {
    year: "May 2022 - Present",
    role: "Software Engineer 2",
    link: "https://joveo.com",
    company: "JOVEO",
    description: [
      `Platform Engineering Lead - Built core authentication system and app switcher powering 10+ products`,
      `Reduced tech-ops workload by 80% - Engineered advanced user management system handling cross-product access control`,
      `Cut CSM queries by 30% - Developed AI-powered chatbot with customizable branding for seamless user support`,
      `Acquired 10+ new customers - Built Facebook Business Manager-inspired interface that drove immediate user engagement`,
      `Boosted NPS by 210% - Led design collaboration improving UI/UX and accessibility across existing systems`,
      `Accelerated dev velocity - Core contributor to design system library with modular React components and standardized styling`,
    ],
    technologies: ["Angular","React","MaterialUI","NextJS", "CSS", "Javascript", "Typescript"],
  },
  {
    year: "June 2021 - May 2022",
    role: "Software Engineer-UI",
    link: "https://ofbusiness.in",
    company: "OFBUSINESS",
    description: [
      `Automated E-way Bill operations - Built interface replacing manual government portal processes, streamlining logistics workflows`,
      `Eliminated manual financial processes - Created ledger management and client onboarding UI for GSTIN/PAN/banking operations`,
      `Centralized loan management - Developed actionable dashboards for applications, approvals, and payment reminders`,
    ],
    technologies: ["React","AngularJS", "CSS", "HTML", "Javascript"],
  },
  {
    year: "Jan 2021 - May 2021",
    role: "Software Engineering Intern",
    link: "https://zostel.com",
    company: "ZOSTEL",
    description: [
      `Solely designed and built Instagram-like UI with additional tools for monitoring social media metrics from scratch`,
      `Implemented dynamic grids and charts for real-time monitoring of bookings, sales, and ratings, replacing manual Excel comparisons and saving significant time and effort`,
    ],
    technologies: ["React", "CSS", "HTML", "Javascript"],
  },
];

export const NAVLINKS = {
  github: "https://github.com/Naman-l",
  linkedIn: "https://www.linkedin.com/in/naman-sharma-dev98/",
  x: "https://x.com/the_growing_up",
};


export const HERO_CONTENT = `
Frontend Engineer at Joveo who builds revenue-driving digital products. 4+ years transforming business challenges into user experiences that boost acquisition and reduce operational costs. I don't just code—I deliver measurable business impact.\n
`;

export const ABOUT_TEXT = `

I turn coffee into code that actually moves the needle. ☕→💻
While others debate frameworks, I'm building platform solutions that power 10+ products and cut support tickets by 30%. I live in the world of cross-product architecture, shared components, and making enterprise tools that users actually love.
My thing? Fast, unified experiences that scale. When I'm not fixing cross-browser nightmares, I'm building side projects that may or may not take over the world.
Let's build something awesome together. \n`




export const PROJECTS = [
  {
    title: "ZenFitX",
    image: project1,
    description:
      "Built the MVP for this fitness activity booking app. Made landing pages,login via OTP, payments, booking flows, checkout pages, and more.(only mobile web)",
    technologies: ["ReactJs", "TypeScript","JS","CSS"],
    liveLink: "https://zenfitx.in",
    githubLink: "https://github.com/agrawaltejas01/wellness-app"
  },
  {
    title: "Crypto Price Tracker",
    image: project3,
    description:
      "Realtime access to prices of over 250 cryptocurrencies using Coinbase Pro APIs. ",
    technologies: ["React", "CSS", "Websockets"],
    liveLink: "http://cryptopricetracker.vercel.app/",
    githubLink: "https://github.com/Naman-l/cryptoprice-tracker"
  },
  {
    title: "Twitter Clone",
    image: project2,
    description:
      "Built a frontend Twitter clone using React.js, styled using CSS, material UI and Deployed using Firebase.",
    technologies: ["React", "Tailwind", "Firebase"],
    liveLink: "https://twitter-clone-38274.web.app/",
    githubLink: "https://github.com/Naman-l/twitter-clone"
  },
];

export const CONTACT = {
  email: "namansharma99680@gmail.com",
  phoneNo: "+91-8239097117",
};

