"use client";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

export const useProjects = () => {
  const { language } = useLanguage();
  
  const projects = [
    {
      id: 1,
      title: "Beauty Template",
      des: "Elegant, minimal e-commerce for beauty & lifestyle brands",
      description: "Elegant, minimal e-commerce for beauty & lifestyle brands",
      img: "/beauteTemplate.png",
      iconLists: ["/next.svg", "/tail.svg", "/ts.svg"],
      link: "https://template1-preview-huqm.vercel.app/",
      skills: "4 Required Sections,4 Optional Sections",
      category: "Web",
    },
    {
      id: 2,
      title: "HYPER Template",
      des: "Modern, feature-rich template for furniture & home goods",
      description: "Modern, feature-rich template for furniture & home goods",
      img: "/hyperTemplate.png",
      iconLists: ["/next.svg", "/tail.svg", "/ts.svg"],
      link: "https://template2-preview.vercel.app/",
      skills: "4 Required Sections,5 Optional Sections",
      category: "Web",
    },
    {
      id: 3,
      title: "Kofe Template",
      des: "Coffee shop themed storefront for cafes & bakeries",
      description: "Coffee shop themed storefront for cafes & bakeries",
      img: "/kofeTemplate.png",
      iconLists: ["/next.svg", "/tail.svg", "/ts.svg"],
      link: "https://template3-preview.vercel.app/",
      skills: "4 Required Sections,3 Optional Sections",
      category: "Web",
    },
  ];

  return { projects, loading: false };
};

export const useNavItems = () => {
  const { language } = useLanguage();

  return [
    { name: language === "en" ? "About" : "حول", link: "#about" },
    { name: language === "en" ? "Projects" : "المشاريع", link: "#projects" },
    {
      name: language === "en" ? "Testimonials" : "الشهادات",
      link: "#testimonials",
    },
    { name: language === "en" ? "Contact" : "اتصل بنا", link: "#contact" },
  ];
};

export const useCompanies = () => {
  const { language } = useLanguage();

  return [
    {
      id: 1,
      name: "Upwork",
      img: "/upwork.svg",
    },
    {
      id: 2,
      name: "One",
      img: "/one.svg",
    },
    {
      id: 3,
      name: "Arcelora",
      img: "/arcelora.svg",
    },
    {
      id: 4,
      name: "MY ELEVATORS",
      img: "/My Elevators Logo.svg",
    },
    {
      id: 5,
      name: "Captain Asyuty",
      img: "/elasyuty.svg",
    },
    {
      id: 6,
      name: "Fiverr",
      img: "/fiverr.svg",
    },
    {
      id: 7,
      name: "Archelora",
      img: "/Archelora.svg",
    },
    {
      id: 8,
      name: "B2B",
      img: "/B2b.svg",
    },
    {
      id: 9,
      name: "EgConsole",
      img: "/EgConsoleLogo.svg",
    },
    {
      id: 10,
      name: "Fitness SaaS",
      img: "/FitnessSaaS.svg",
    },
    {
      id: 11,
      name: "EESC",
      img: "/EESC.svg",
    },
    {
      id: 12,
      name: "MyNursery",
      img: "/MyNursery.svg",
    },
  ];
};

export const useWorkExperience = () => {
  const { language } = useLanguage();

  return [
    {
      id: 1,
      title: language === "en" ? "Web Development" : "تطوير الويب",
      desc:
        language === "en"
          ? "We are team of developers at Fusion Softworks, building scalable web applications using Next.js and modern frontend technologies."
          : "نحن فريقاً من المطورين في بناء تطبيقات ويب قابلة للتوسع باستخدام والتقنيات الأمامية الحديثة",
      className: "md:col-span-2",
      thumbnail: "/exp1.svg",
    },
    {
      id: 2,
      title: language === "en" ? "Game Development" : "تطوير الألعاب",
      desc:
        language === "en"
          ? "Develop and deploy immersive gaming experiences using Unity for various platforms, integrating AI tools for enhanced user engagement."
          : "نطور و ننشر تجارب ألعاب غامرة باستخدام منصات متعددة، مع دمج أدوات الذكاء الاصطناعي لتعزيز التفاعل مع المستخدم.",
      className: "md:col-span-2",
      thumbnail: "/exp2.svg",
    },
    {
      id: 3,
      title: language === "en" ? "ERP System" : "ERP نظام",
      desc:
        language === "en"
          ? "Design and implement robust ERP systems to streamline operations for clients, improving efficiency and data management."
          : "صمم ونفذ أنظمة قوية لتبسيط العمليات للعملاء، مما يحسن الكفاءة وإدارة البيانات",
      className: "md:col-span-2",
      thumbnail: "/exp3.svg",
    },
    {
      id: 4,
      title:
        language === "en"
          ? "AI & Automation Specialist"
          : "أخصائي الذكاء الاصطناعي والأتمتة",
      desc:
        language === "en"
          ? "Integrated AI and automation tools into existing systems, enhancing business processes and reducing manual workloads for clients."
          : "دمج أدوات الذكاء الاصطناعي والأتمتة في الأنظمة الحالية، مما يعزز العمليات التجارية ويقلل من الأعباء اليدوية للعملاء.",
      className: "md:col-span-2",
      thumbnail: "/exp4.svg",
    },
  ];
};

export const useTestimonials = () => {
  const { language } = useLanguage();

  return [
    {
      quote:
        language === "en"
          ? "These People are awesome, very active and understandable. Strongly recommend!"
          : "هذا الرجل رائع، نشط جداً ويسهل فهمه. أوصي به بشدة!",
      name: language === "en" ? "Bader" : "بدر",
      title: language === "en" ? "Upwork Client" : "عميل من أب وورك",
    },
    {
      quote: language === "en" ? "Highly recommended!" : "موصى به بشدة!",
      name: language === "en" ? "" : "",
      title: language === "en" ? "Fiverr Client" : "عميل فايفر",
    },
    {
      quote:
        language === "en"
          ? "Ahmed's technical skills and attention to detail are unmatched. He was able to bring our vision to life with his innovative solutions and creative approach."
          : "مهارات أحمد الفنية واهتمامه بالتفاصيل لا مثيل له. تمكن من تحقيق رؤيتنا بحلوله المبتكرة ونهجه الإبداعي.",
      name: language === "en" ? "Captain Asyuty" : "كابتن اسيوطى", // This one is not translated because it's a specific name
      title:
        language === "en"
          ? "CEO of Captainasyuty.com"
          : "المدير التنفيذي لموقع Captainasyuty.com",
    },
  ];
};

export const useSocialMedia = () => {
  return [
    {
      id: 1,
      img: "/git.svg",
      link: "https://github.com/Brutalxnor",
    },
    {
      id: 2,
      img: "/twit.svg",
      link: "https://x.com/brutalxnor",
    },
    {
      id: 3,
      img: "/link.svg",
      link: "https://www.linkedin.com/in/ahmed-mahmoud-613867239/",
    },
  ];
};

export const useGridItems = () => {
  const { language } = useLanguage();

  return [
    {
      id: 1,
      title:
        language === "en"
          ? "Dedicated to Client Collaboration and Open Communication"
          : "مكرس للتعاون مع العملاء والاتصالات المفتوحة",
      description: "",
      className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh] ",
      imgClassName: "w-full h-full",
      titleClassName: "justify-end",
      img: "/laptop.svg",
      spareImg: "",
    },
    {
      id: 2,
      title:
        language === "en"
          ? "Flexible with Time Zone Communications"
          : "مرونة في الاتصالات عبر المناطق الزمنية",
      description: "",
      className: "lg:col-span-2 md:col-span-3 md:row-span-2",
      imgClassName: "",
      titleClassName: "justify-start",
      img: "",
      spareImg: "",
    },
    {
      id: 3,
      title: language === "en" ? "My Tech Stack" : "مجموعة تقنياتي",
      description:
        language === "en" ? "I constantly try to improve" : "أحاول دائمًا التحسن",
      className: "lg:col-span-2 md:col-span-3 md:row-span-2",
      imgClassName: "",
      titleClassName: "justify-center",
      img: "",
      spareImg: "",
    },
    {
      id: 4,
      title:
        language === "en"
          ? "Tech enthusiast with a passion for development."
          : "شغوف بالتكنولوجيا وتطوير البرمجيات.",
      description: "",
      className: "lg:col-span-2 md:col-span-3 md:row-span-1",
      imgClassName: "",
      titleClassName: "justify-start",
      img: "/grid.svg",
      spareImg: "/b4.svg",
    },

    {
      id: 5,
      title:
        language === "en"
          ? "Currently Working on a JS Animation Library"
          : "أعمل حاليًا على مكتبة رسوم متحركة JS",
      description: language === "en" ? "The Inside Scoop" : "المعلومات الداخلية",
      className: "md:col-span-3 md:row-span-2",
      imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
      titleClassName: "justify-center md:justify-start lg:justify-center",
      img: "/b5.svg",
      spareImg: "",
    },
    {
      id: 6,
      title:
        language === "en"
          ? "Interested in Starting a Project Together?"
          : "مهتم ببدء مشروع معًا؟",
      description: "",
      className: "lg:col-span-2 md:col-span-3 md:row-span-1 bg-[#AAC4FF]",
      imgClassName: "",
      titleClassName: "justify-center md:max-w-full max-w-60 text-center",
      spareImg: "",
    },
  ];
};
