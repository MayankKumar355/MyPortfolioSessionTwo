import {
  mobile,
  backend,
  web,
  nodejs,
  mongodb,
  git,
  figma,
  css,
  flutter,
  starbucks,
  carrent,
  tripguide,
  invent,
  freelancer,
  Blinkit,
  lalingo,
} from "../assets";


export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Flutter Developer",
    icon: flutter,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
];

const technologies = [
  {
    name: "flutter",
    icon: flutter,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
];
const experiences = [
  {
    title: "Flutter Developer",
    company_name: "InventColab Pvt Ltd",
    icon: invent,
    iconBg: "#383E56",
    date: "February 2025 - August 2025",
    points: [
      "Learning the fundamentals of Flutter development, including the Dart programming language and Flutter framework.",
      "Assisting in the development and maintenance of Flutter applications.",
      "Collaborating with senior developers to create efficient, scalable, and user-friendly mobile applications.",
      "Writing clean and well-documented code.",
      "Participating in code reviews and bug fixing sessions.",
      "Testing and debugging applications to ensure they meet quality standards.",
      "Researching and implementing new features and functionalities in Flutter applications."
    ],
  },
  {
    title: "Freelance Developer",
    company_name: "Freelancer",
    icon: freelancer,
    iconBg: "#E6DEDD",
    date: "5 May 2026 - Present",
    points: [
      "Specialize in delivering high-performance, end-to-end mobile solutions by leveraging Flutter for creating intuitive, cross-platform user interfaces, while architecting secure and scalable server-side logic using Node.js, Express.js, and MongoDB. My focus remains on streamlining the development lifecycle from initial UI/UX prototyping to backend API integration, ensuring seamless data flow, robust authentication, and optimal application performance for diverse client requirements."
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Laliango App",
    description:
      "•Developed a cross-platform chat aplication application using Flutter Used getx for state management",
    tags: [
      {
        name: "Dart",
        color: "blue-text-gradient",
      },
      {
        name: "SuperBase",
        color: "green-text-gradient",
      },
      {
        name: "State Mangement",
        color: "pink-text-gradient",
      },
    ],
    image: lalingo,
    source_code_link: "https://github.com/MayankKumar355",
  },
  {
    name: "Blinkit Copy App",
    description:
      " Built a secure Signup/ Login workflow using Node.js and Express, implementing OTP-based verification and Forgot Password features via Nodemailer.",
    tags: [
      {
        name: "Dart",
        color: "blue-text-gradient",
      },
      {
        name: "Node js,Express.js,MoogoDB ",
        color: "green-text-gradient",
      },
      {
        name: "State Mangement",
        color: "pink-text-gradient",
      },
    ],
    image: Blinkit,
    source_code_link: "https://github.com/MayankKumar355",
  },
];

export { services, technologies, experiences, testimonials, projects };
