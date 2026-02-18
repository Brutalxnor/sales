"use client";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState, useEffect } from "react";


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



