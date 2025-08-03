import {
  Code2,
  GraduationCap,
  Briefcase,
  Award,
  Rocket,
  Heart,
  Coffee,
  BookOpen,
  Zap,
  Database,
  Server,
  Cloud,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

import PROJECT_IMG_1 from "../assets/images/project-1.png";
import PROJECT_IMG_2 from "../assets/images/project-2.png";
import PROJECT_IMG_3 from "../assets/images/project-3.png";
import PROJECT_IMG_4 from "../assets/images/project-4.png";
import PROJECT_IMG_5 from "../assets/images/project-5.png";
import PROJECT_IMG_6 from "../assets/images/project-6.png";
import PROJECT_IMG_7 from "../assets/images/project-7.png";

export const SKILLS_CATEGORY = [
  {
    title: "Frontend",
    icon: Code2,
    description: "Estetik ve duyarlı kullanıcı arayüzleri",
    skills: [
      { name: "JavaScript", level: 70, color: "bg-blue-600" },
      { name: "React", level: 70, color: "bg-blue-500" },
      { name: "Next.js", level: 65, color: "bg-gray-800" },
      { name: "Tailwind CSS", level: 75, color: "bg-cyan-500" },
      { name: "Framer Motion", level: 55, color: "bg-pink-500" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    description: "Dayanıklı/sağlam sunucu tarafı çözümler",
    skills: [
      { name: "Node.js", level: 65, color: "bg-green-500" },
      { name: "Express.js", level: 65, color: "bg-gray-700" },
      { name: "REST APIs", level: 50, color: "bg-orange-500" },
    ],
  },
  {
    title: "Database",
    icon: Database,
    description: "Veri saklama süreçlerini yönetmek ve iyileştirmek",
    skills: [
      { name: "MongoDB", level: 85, color: "bg-green-600" },
      { name: "Axios", level: 75, color: "bg-red-500" },
      { name: "SQL", level: 65, color: "bg-indigo-600" },
    ],
  },
  {
    title: "DevOps",
    icon: Cloud,
    description: "Uygulamaları yayına almak ve büyütmek",
    skills: [
      { name: "Vercel", level: 70, color: "bg-gray-900" },
      { name: "Git", level: 75, color: "bg-orange-700" },
      { name: "AWS", level: 50, color: "bg-orange-600" },
    ],
  },
];

export const TECH_STACK = [
  "JavaScript",
  "TypeScript",
  "HTML5",
  "CSS3",
  "Sass",
  "Vite",
  "ThreeJS",
  "RS232",
  "C#",
  ".NET",
  "Entity Framework",
];

export const STATS = [
  { number: "15+", label: "Tamamlanan Projeler" },
  { number: "1+", label: "Deneyim ( YIL )" },
  { number: "20+", label: "Teknolojiler" },
  { number: "100%", label: "İlgi" },
];

export const PROJECTS = [
  {
    id: 1,
    title: "WeShe - E-Ticaret Websitesi",
    description:
      "Modern bir kullanıcı arayüzüne sahip bu e-ticaret uygulaması, ürün, sipariş ve kullanıcı yönetimini kapsayan kapsamlı bir admin paneli içerir. Yöneticiler ürünleri kolayca ekleyip düzenleyebilir, sipariş durumlarını takip edebilir ve kullanıcı rollerini yönetebilir.",
    image: PROJECT_IMG_1,
    tags: ["React",'NodeJS','Express','Vite', "Tailwind", "JavaScript",'Axios','React Router Dom','React Toastify'],
    liveUrl: "https://weshe-frontend.vercel.app",
    githubUrl: "https://github.com/Mertatci1/eCommerce/tree/main",
    featured: false,
    category: "Full Stack",
  },
  {
    id: 2,
    title: "Talkoo - Gerçek zamanlı mesajlaşma ve video arama uygulaması",
    description:
      "Talkoo, kullanıcıların anlık olarak mesajlaşmasına ve yüksek kaliteli video görüşmeleri yapmasına olanak tanıyan gerçek zamanlı bir iletişim uygulamasıdır. WebSocket teknolojisi ile geliştirilen sistem, gecikmesiz ve kesintisiz iletişim deneyimi sunar.",
    image: PROJECT_IMG_2,
    tags: ["React", "Node.js", "MongoDB", "Tailwind",'JWT','Tanstack Query','Stream','Express','Mongoose',],
    liveUrl: "https://github.com/Mertatci1/talkoo",
    githubUrl: "https://github.com/Mertatci1/talkoo",
    featured: true,
    category: "Full Stack",
  },
  /** 
  {
    id: 3,
    title: "Task Management App",
    description:
      "Collaborative project management tool with real-time updates, team chat, and advanced analytics dashboard.",
    image: PROJECT_IMG_3,
    tags: ["Next.js", "TypeScript", "Node.js", "MongoDb"],
    liveUrl: "https://youtu.be/fZK57PxKC-0",
    githubUrl: "#",
    featured: true,
    category: "Web App",
  },
  {
    id: 4,
    title: "AI-Powered Interview Prep App",
    description:
      "A smart AI-powered Interview Preparation App using the MERN stack — along with the Gemini API for intelligent Q&A generation",
    image: PROJECT_IMG_4,
    tags: ["Next.js", "TypeScript", "Node.js", "MongoDb"],
    liveUrl: "https://youtu.be/yKB9OyM-ao4",
    githubUrl: "#",
    featured: false,
    category: "Web App",
  },

  {
    id: 5,
    title: "Resume Builder App",
    description:
      "a fully functional Resume Builder App using the MERN stack along with Tailwind CSS for a clean, modern UI.",
    image: PROJECT_IMG_5,
    tags: ["Next.js", "TypeScript", "Node.js", "MongoDb"],
    liveUrl: "https://youtu.be/q3u_fpkjLk8",
    githubUrl: "#",
    featured: false,
    category: "Web App",
  },

  {
    id: 6,
    title: "Expense Tracker App",
    description:
      "This app includes user authentication with JWT, income and expense tracking, interactive charts, and the ability to export data in Excel format.",
    image: PROJECT_IMG_6,
    tags: ["Next.js", "TypeScript", "Node.js", "MongoDb"],
    liveUrl: "https://youtu.be/PQnbtnsYUho",
    githubUrl: "#",
    featured: true,
    category: "Web App",
  },
**/
  // {
  //   id: 7,
  //   title: "Polling App",
  //   description:
  //     "Polling app with features like user authentication, creating polls, voting, bookmarking, closing polls, and managing bookmarked or voted polls. Perfect for mastering MERN stack development!",
  //   image: PROJECT_IMG_7,
  //   tags: ["React", "Framer Motion", "Tailwind", "Vercel"],
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   featured: false,
  //   category: "Frontend",
  // },
];

export const JOURNEY_STEPS = [
  {
    year: "2018",
    title: "Programlama Yolculuğuma İlk Adım",
    company: "kendim",
    description:
      "HTML, CSS ve JavaScript ile web geliştirmeyi öğrenmeye başladım ve ilk web sitemi yaptım.",
    icon: Code2,
    color: "bg-blue-500",
  },
  {
    year: "2022",
    title: "İlk Stajım",
    company: "Tümer Mühendislik",
    description:
      "İnsansız hava araçlarında kullanılan Attitude and Heading Reference System (AHRS) ve Inertial Measurement Unit (IMU) sistemlerine yönelik yazılım geliştirme çalışmalarında ekip olarak görev aldık.",
    icon: Briefcase,
    color: "bg-green-500",
  },
  {
    year: "2023",
    title: "İkinci Stajım",
    company: "Tümer Mühendislik",
    description:
      "Savunma sanayisine yönelik kablo demeti test sistemleri (CHTS) üzerinde çalışan Fatih isimli projenin çözümlerinin geliştirilmesinde ekip olarak aktif rol aldık.",
    icon: Briefcase,
    color: "bg-green-500",
  },
  {
    year: "2023",
    title: "Yazılım Mühendisliği Diploması",
    company: "Okan Üniversitesi",
    description:
      "Bitirme projemiz kapsamında, Tinder benzeri çalışan bir evcil hayvan eşleştirme uygulaması geliştirdik ve 2023 ün temmuz ayında mezuniyet belgemi aldım.",
    icon: GraduationCap,
    color: "bg-purple-500",
  },
  {
    year: "2023-2024",
    title: "Yazılım Mühendisi | Proje Sorumlusu",
    company: "Tümer Mühendislik",
    description:
      "ROKETSAN’ın kablo üretimi yapan alt yüklenicileri için geliştirilen Kablo Demeti Test Sistemi ve Kablo Uzunluk Ölçer projelerinde hem yazılım geliştirme hem de proje yönetimi sorumluluklarını üstlendik.",
    icon: Rocket,
    color: "bg-orange-500",
  },
];

export const PASSIONS = [
  {
    icon: Heart,
    title: "Kullanıcı Deneyimi",
    description: "Kullanıcıların sevdiği, sezgisel arayüzler tasarlamak",
  },
  {
    icon: Coffee,
    title: "Problem çözme",
    description: "Karmaşık zorlukları zarif çözümlere dönüştürmek",
  },
  {
    icon: BookOpen,
    title: "Sürekli Öğrenme",
    description: "Yeni teknolojileri ve en iyi uygulamaları sürekli keşfetmek",
  },
];

export const SOCIAL_LINKS = [
    {
      name: "GitHub",
      icon: FiGithub,
      url: "https://github.com/Mertatci1/",
      color: "hover:text-gray-400",
      bgColor: "hover:bg-gray-800",
    },
    {
      name: "LinkedIn",
      icon: FiLinkedin,
      url: "https://linkedin.com/in/mertatci",
      color: "hover:text-blue-400",
      bgColor: "hover:bg-blue-500/10",
    },
    {
      name: "Twitter",
      icon: FiTwitter,
      url: "https://twitter.com",
      color: "hover:text-sky-400",
      bgColor: "hover:bg-sky-500/10",
    },
    {
      name: "Email",
      icon: Mail,
      url: "ahmetmertatci@outllook.com",
      color: "hover:text-green-400",
      bgColor: "hover:bg-green-500/10",
    },
  ];

  export const CONTACT_INFO = [
    {
      icon: MapPin,
      label: "İkamet",
      value: "Kocaeli, Gebze / Türkiye",
    },
    {
      icon: Mail,
      label: "Email",
      value: "ahmetmertatci@outlook.com",
    },
    {
      icon: Phone,
      label: "Telefon",
      value: "+90 (538) 586-4944",
    },
  ];