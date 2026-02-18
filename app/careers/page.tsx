"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Briefcase, ArrowRight, MapPin, Clock } from "lucide-react";
import Link from "next/link";

export default function CareersPage() {
  const { language } = useLanguage();

  const openings = [
    {
      title: language === "en" ? "Senior Full Stack Engineer" : "مهندس Full Stack أول",
      type: language === "en" ? "Full Time" : "دوام كامل",
      location: language === "en" ? "Remote / Cairo" : "عن بعد / القاهرة",
      desc: language === "en" ? "We need an expert in React, Node.js and Cloud architecture." : "نحتاج خبير في React و Node.js وهندسة السحاب."
    },
    {
      title: language === "en" ? "UI/UX Designer" : "مصمم واجهات وتجربة مستخدم",
      type: language === "en" ? "Contract" : "عقد",
      location: language === "en" ? "Remote" : "عن بعد",
      desc: language === "en" ? "Creative designer needed for web and mobile application interfaces." : "مطلوب مصمم مبدع لواجهات تطبيقات الويب والجوال."
    },
    {
      title: language === "en" ? "React Native Developer" : "مطور React Native",
      type: language === "en" ? "Full Time" : "دوام كامل",
      location: language === "en" ? "Cairo" : "القاهرة",
      desc: language === "en" ? "Experienced mobile developer to lead our mobile team." : "مطور جوال خبير لقيادة فريق الجوال لدينا."
    }
  ];

  return (
    <div className="min-h-screen text-white overflow-x-hidden relative">
      {/* Background Image - Mobile */}
      <div
        className="absolute inset-0 w-full h-full -z-10 md:hidden"
        style={{
          backgroundImage: "url('/Home 2 (1).png')",
          backgroundSize: "100% 100%",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Background Image - Desktop */}
      <div
        className="hidden md:block absolute inset-0 w-full h-full -z-10"
        style={{
          backgroundImage: "url('/Homee.png')",
          backgroundSize: "100% 100%",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat",
        }}
      />

      <Header />

      <section className="pt-40 pb-20 px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
            <motion.div
             initial={{ opacity: 0, y: -20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-[#05fa88] font-bold text-sm tracking-widest uppercase mb-4"
          >
            {language === "en" ? "We Are Hiring" : "نحن نوظف"}
          </motion.div>
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {language === "en" ? "Join The Revolution" : "انضم إلى الثورة"}
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-white/70 leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {language === "en"
              ? "We are always looking for talented individuals who share our passion for technology and innovation."
              : "نحن نبحث دائمًا عن أفراد موهوبين يشاركوننا شغفنا حول التكنولوجيا والابتكار."}
          </motion.p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid gap-6">
            {openings.map((job, i) => (
              <motion.div
                key={i}
                className="group bg-[#112935] border border-white/10 p-8 rounded-3xl hover:border-[#009952] transition-colors relative overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#009952]/5 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-[#009952]/10 transition-colors" />
                
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold group-hover:text-[#05fa88] transition-colors">{job.title}</h3>
                    <p className="text-white/60 max-w-xl">{job.desc}</p>
                    <div className="flex flex-wrap gap-4 text-sm font-medium">
                      <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 text-white/80 border border-white/5">
                        <Briefcase size={14} className="text-[#05fa88]" />
                        {job.type}
                      </span>
                      <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 text-white/80 border border-white/5">
                         <MapPin size={14} className="text-[#05fa88]" />
                        {job.location}
                      </span>
                    </div>
                  </div>
                  
                  <Link
                    href="mailto:careers@primesoftworks.com"
                    className="flex-shrink-0 px-6 py-3 bg-[#009952] hover:bg-[#00cc6d] text-white rounded-xl transition-all flex items-center gap-2 font-bold shadow-lg shadow-[#009952]/20 hover:shadow-[#009952]/40 hover:-translate-y-1"
                  >
                    {language === "en" ? "Apply Now" : "قدم الآن"}
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="mt-16 p-10 bg-gradient-to-r from-[#009952]/10 to-transparent border border-[#009952]/20 rounded-3xl text-center relative overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-3 text-white">
                {language === "en" ? "Don't see a fit?" : "لم تجد الوظيفة المناسبة؟"}
                </h3>
                <p className="text-white/60 mb-8 max-w-xl mx-auto">
                {language === "en"
                    ? "Send us your CV anyway! We are always happy to meet great people and update our database for future opportunities."
                    : "أرسل سيرتك الذاتية على أي حال! نحن نسعد دائمًا بلقاء أشخاص رائعين وتحديث قاعدة بياناتنا لفرص العمل المستقبلية."}
                </p>
                <Link
                href="mailto:careers@primesoftworks.com"
                className="inline-block px-8 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-xl transition-colors font-semibold"
                >
                {language === "en" ? "Send General Application" : "أرسل طلب عام"}
                </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
