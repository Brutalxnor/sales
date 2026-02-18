// data/toolSuiteData.ts
"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export const useToolSuiteData = () => {
  const { language } = useLanguage();

  return {
    hero: {
      title:
        language === "en"
          ? "Access 50+ Premium Tools For One Low Price"
          : "الوصول إلى أكثر من 50 أداة متميزة بسعر منخفض واحد",
      subtitle:
        language === "en"
          ? "Save over $5,237 every month with our all-in-one tools collection"
          : "وفر أكثر من 5,237 دولار شهريًا مع مجموعة أدواتنا الشاملة",
      cta: language === "en" ? "Get VIP Access" : "احصل على وصول VIP",
      countdown: language === "en" ? "Limited time offer" : "عرض لفترة محدودة",
    },
    problem: {
      title:
        language === "en"
          ? "Paying For Individual Tools Is Killing Your Profits"
          : "دفع ثمن الأدوات الفردية يقتل أرباحك",
      painPoints: [
        {
          id: 1,
          title:
            language === "en"
              ? "High Subscription Costs"
              : "تكاليف اشتراك عالية",
          description:
            language === "en"
              ? "Premium software costs add up quickly and drain your resources"
              : "تتراكم تكاليف البرامج المتميزة بسرعة وتستنزف مواردك",
        },
        {
          id: 2,
          title:
            language === "en"
              ? "Managing Multiple Accounts"
              : "إدارة حسابات متعددة",
          description:
            language === "en"
              ? "Juggling dozens of logins, passwords, and subscription renewals"
              : "التعامل مع العشرات من بيانات تسجيل الدخول وكلمات المرور وتجديدات الاشتراك",
        },
        {
          id: 3,
          title: language === "en" ? "Limited Functionality" : "وظائف محدودة",
          description:
            language === "en"
              ? "Free alternatives lack the powerful features needed for real growth"
              : "تفتقر البدائل المجانية إلى الميزات القوية اللازمة للنمو الحقيقي",
        },
        {
          id: 4,
          title: language === "en" ? "Payment Challenges" : "تحديات الدفع",
          description:
            language === "en"
              ? "Difficulty using international payment methods from MENA region"
              : "صعوبة استخدام طرق الدفع الدولية من منطقة الشرق الأوسط وشمال إفريقيا",
        },
      ],
    },
    valueProposition: {
      title:
        language === "en"
          ? "Transform Your Business With Premium Tools At Fraction Of The Cost"
          : "حول عملك بأدوات متميزة بجزء بسيط من التكلفة",
      subtitle:
        language === "en"
          ? "Get $5,237+ value for just $29.95 per month"
          : "احصل على قيمة تزيد عن 5,237 دولار مقابل 29.95 دولار فقط شهرياً",
      savings:
        language === "en"
          ? "Save 99% on essential business tools"
          : "وفر 99٪ على أدوات العمل الأساسية",
    },
    howItWorks: {
      title:
        language === "en" ? "Simple 3-Step Process" : "عملية بسيطة من 3 خطوات",
      steps: [
        {
          id: 1,
          title:
            language === "en" ? "Sign Up For Access" : "سجل للحصول على الوصول",
          description:
            language === "en"
              ? "Create your account in less than 60 seconds"
              : "أنشئ حسابك في أقل من 60 ثانية",
        },
        {
          id: 2,
          title:
            language === "en"
              ? "Install Browser Extension"
              : "قم بتثبيت ملحق المتصفح",
          description:
            language === "en"
              ? "Follow our simple installation guide"
              : "اتبع دليل التثبيت البسيط الخاص بنا",
        },
        {
          id: 3,
          title:
            language === "en"
              ? "Access All Premium Tools"
              : "الوصول إلى جميع الأدوات المتميزة",
          description:
            language === "en"
              ? "Instantly use 50+ premium tools with no limits"
              : "استخدم على الفور أكثر من 50 أداة متميزة بدون قيود",
        },
      ],
      setupTime: language === "en" ? "2-minute setup" : "إعداد في دقيقتين",
    },
    popularTools: [
      {
        id: 1,
        name: "ChatGPT Plus",
        originalPrice: "$20",
        icon: "/images/tools/chatgpt.svg",
        useCase:
          language === "en"
            ? "Create content, get answers, and automate tasks with AI"
            : "إنشاء المحتوى والحصول على إجابات وأتمتة المهام باستخدام الذكاء الاصطناعي",
      },
      {
        id: 2,
        name: "Midjourney",
        originalPrice: "$30",
        icon: "/images/tools/midjourney.svg",
        useCase:
          language === "en"
            ? "Generate stunning artwork and marketing visuals"
            : "إنشاء أعمال فنية ومرئيات تسويقية مذهلة",
      },
      {
        id: 3,
        name: "Pipiads",
        originalPrice: "$263",
        icon: "/images/tools/pipiads.svg",
        useCase:
          language === "en"
            ? "Discover winning ad strategies from competitors"
            : "اكتشف استراتيجيات الإعلانات الناجحة من المنافسين",
      },
      {
        id: 4,
        name: "HeyGen",
        originalPrice: "$178",
        icon: "/images/tools/heygen.svg",
        useCase:
          language === "en"
            ? "Create professional AI videos in minutes"
            : "إنشاء مقاطع فيديو احترافية بالذكاء الاصطناعي في دقائق",
      },
      {
        id: 5,
        name: "CreativeOS",
        originalPrice: "$99",
        icon: "/images/tools/creativeos.svg",
        useCase:
          language === "en"
            ? "Design beautiful graphics without design skills"
            : "تصميم رسومات جميلة بدون مهارات تصميم",
      },
      {
        id: 6,
        name: "VidIQ",
        originalPrice: "$49",
        icon: "/images/tools/vidiq.svg",
        useCase:
          language === "en"
            ? "Optimize YouTube content for maximum reach"
            : "تحسين محتوى YouTube للوصول الأقصى",
      },
    ],
    testimonials: [
      {
        id: 1,
        name: language === "en" ? "Ahmed K." : "أحمد ك.",
        location: language === "en" ? "Dubai, UAE" : "دبي، الإمارات",
        image: "/images/testimonials/ahmed.jpg",
        quote:
          language === "en"
            ? "ToolSuite has transformed my e-commerce business. I'm saving over $3,000 monthly while using premium tools I couldn't afford before."
            : "لقد غيّرت ToolSuite نشاطي التجاري الإلكتروني. أوفر أكثر من 3,000 دولار شهريًا مع استخدام أدوات متميزة لم أستطع تحمل تكلفتها من قبل.",
      },
      {
        id: 2,
        name: language === "en" ? "Layla M." : "ليلى م.",
        location: language === "en" ? "Riyadh, KSA" : "الرياض، السعودية",
        image: "/images/testimonials/layla.jpg",
        quote:
          language === "en"
            ? "Access to all these AI tools has helped me launch my content creation business. The support team is amazing too!"
            : "لقد ساعدني الوصول إلى جميع أدوات الذكاء الاصطناعي هذه في إطلاق عملي في إنشاء المحتوى. فريق الدعم رائع أيضًا!",
      },
      {
        id: 3,
        name: language === "en" ? "Omar T." : "عمر ت.",
        location: language === "en" ? "Cairo, Egypt" : "القاهرة، مصر",
        image: "/images/testimonials/omar.jpg",
        quote:
          language === "en"
            ? "I was skeptical at first, but ToolSuite delivered everything promised. Now I can compete with bigger businesses using the same premium tools."
            : "كنت متشككًا في البداية، لكن ToolSuite قدمت كل ما وعدت به. الآن يمكنني منافسة الشركات الأكبر باستخدام نفس الأدوات المتميزة.",
      },
    ],
    comparison: {
      title:
        language === "en" ? "ToolSuite vs. Others" : "ToolSuite مقابل الآخرين",
      features: [
        {
          id: 1,
          name: language === "en" ? "Reliable Access" : "وصول موثوق",
          toolSuite: true,
          others: false,
        },
        {
          id: 2,
          name: language === "en" ? "No Downtime" : "بدون توقف",
          toolSuite: true,
          others: false,
        },
        {
          id: 3,
          name: language === "en" ? "Multiple Accounts" : "حسابات متعددة",
          toolSuite: true,
          others: false,
        },
        {
          id: 4,
          name: language === "en" ? "Unlimited Credits" : "رصيد غير محدود",
          toolSuite: true,
          others: false,
        },
        {
          id: 5,
          name: language === "en" ? "New Tools Monthly" : "أدوات جديدة شهريًا",
          toolSuite: true,
          others: false,
        },
      ],
    },
    limitedOffer: {
      title: language === "en" ? "Limited Time Offer" : "عرض لفترة محدودة",
      regularPrice: "$49.95",
      salePrice: "$29.95",
      savingsPercent: "40%",
      valueEquation:
        language === "en"
          ? "$5,237 in tools for just $29.95"
          : "أدوات بقيمة 5,237 دولار مقابل 29.95 دولار فقط",
    },
    faq: {
      title:
        language === "en" ? "Frequently Asked Questions" : "الأسئلة المتداولة",
      questions: [
        {
          id: 1,
          question:
            language === "en"
              ? "How does ToolSuite work?"
              : "كيف تعمل ToolSuite؟",
          answer:
            language === "en"
              ? "ToolSuite works by pooling resources from thousands of members to purchase premium subscriptions. You access all tools through our secure browser extension which automatically logs you into premium accounts."
              : "تعمل ToolSuite من خلال تجميع موارد من آلاف الأعضاء لشراء اشتراكات متميزة. يمكنك الوصول إلى جميع الأدوات من خلال ملحق المتصفح الآمن الذي يسجل دخولك تلقائيًا إلى الحسابات المتميزة.",
        },
        {
          id: 2,
          question:
            language === "en"
              ? "Is my payment secure?"
              : "هل الدفع الخاص بي آمن؟",
          answer:
            language === "en"
              ? "Yes, we use industry-standard encryption and secure payment processors. We never store your full payment details on our servers."
              : "نعم، نحن نستخدم التشفير وفقًا لمعايير الصناعة ومعالجات الدفع الآمنة. نحن لا نخزن تفاصيل الدفع الكاملة الخاصة بك على خوادمنا أبدًا.",
        },
        {
          id: 3,
          question:
            language === "en"
              ? "Can I cancel my subscription?"
              : "هل يمكنني إلغاء اشتراكي؟",
          answer:
            language === "en"
              ? "Yes, you can cancel your subscription at any time. Your access will remain active until the end of your billing period."
              : "نعم، يمكنك إلغاء اشتراكك في أي وقت. سيظل وصولك نشطًا حتى نهاية فترة الفوترة الخاصة بك.",
        },
        {
          id: 4,
          question:
            language === "en"
              ? "Are all tools available in the MENA region?"
              : "هل جميع الأدوات متاحة في منطقة الشرق الأوسط وشمال إفريقيا؟",
          answer:
            language === "en"
              ? "Yes, all tools are accessible from the MENA region. Our system handles any regional restrictions transparently."
              : "نعم، يمكن الوصول إلى جميع الأدوات من منطقة الشرق الأوسط وشمال إفريقيا. يتعامل نظامنا مع أي قيود إقليمية بشكل شفاف.",
        },
        {
          id: 5,
          question:
            language === "en"
              ? "What payment methods do you accept?"
              : "ما هي طرق الدفع التي تقبلونها؟",
          answer:
            language === "en"
              ? "We accept credit cards, PayPal, and various regional payment methods including MADA, STC Pay, and cryptocurrency."
              : "نقبل بطاقات الائتمان وباي بال والعديد من طرق الدفع الإقليمية بما في ذلك مدى و STC Pay والعملات المشفرة.",
        },
      ],
    },
    finalCta: {
      title: language === "en" ? "Start Saving Today" : "ابدأ التوفير اليوم",
      subtitle:
        language === "en"
          ? "Your competitors are already using these tools"
          : "منافسوك يستخدمون هذه الأدوات بالفعل",
      buttonText:
        language === "en" ? "Get VIP Access Now" : "احصل على وصول VIP الآن",
      guarantee:
        language === "en" ? "100% Satisfaction Guarantee" : "ضمان الرضا 100٪",
    },
    footer: {
      copyright:
        language === "en"
          ? `© ${new Date().getFullYear()} ToolSuite. All rights reserved.`
          : `© ${new Date().getFullYear()} ToolSuite. جميع الحقوق محفوظة.`,
      links: [
        {
          id: 1,
          text: language === "en" ? "Privacy Policy" : "سياسة الخصوصية",
          href: "#privacy",
        },
        {
          id: 2,
          text: language === "en" ? "Terms of Service" : "شروط الخدمة",
          href: "#terms",
        },
        {
          id: 3,
          text: language === "en" ? "Contact Us" : "اتصل بنا",
          href: "#contact",
        },
      ],
    },
  };
};
