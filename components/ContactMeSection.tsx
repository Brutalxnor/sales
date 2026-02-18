import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

const ContactMeSection = () => {
  const { language } = useLanguage();

  return (
    <section className="text-center py-16">
      <h2 className="text-3xl font-bold mb-4">
        {language === "en" ? "Get in Touch with Us" : "تواصل معنا"}
      </h2>
      <p className="text-lg text-gray-600 mb-8">
        {language === "en"
          ? "Reach out to discuss how we can help elevate your projects and ideas to the next level."
          : "تواصل معنا لنتحدث عن كيفية مساعدتك في رفع مستوى مشاريعك وأفكارك."}
      </p>
      <Link href="/contact" passHref legacyBehavior>
        <button className="bg-blue-600 text-white py-3 px-8 rounded-lg shadow-lg hover:bg-blue-700 transition duration-300 ease-in-out">
          {language === "en" ? "Contact Us" : "اتصل بنا"}
        </button>
      </Link>
    </section>
  );
};

export default ContactMeSection;
