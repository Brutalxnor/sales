"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Calendar, Clock, ArrowRight, Search } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import Link from "next/link";

const BlogPage = () => {
  const { language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");

  // ✅ FIX: Set initial category based on current language
  const [activeCategory, setActiveCategory] = useState(
    language === "en" ? "All Posts" : "جميع المقالات"
  );

  // ✅ FIX: Update activeCategory when language changes
  useEffect(() => {
    setActiveCategory(language === "en" ? "All Posts" : "جميع المقالات");
  }, [language]);

  // Categories
  const categories = [
    language === "en" ? "All Posts" : "جميع المقالات",
    language === "en" ? "Technology" : "التقنية",
    language === "en" ? "UI/UX Design" : "تصميم UI/UX",
    language === "en" ? "Business" : "الأعمال",
    language === "en" ? "Market Trends" : "اتجاهات السوق",
  ];

  // Blog posts data
  // Blog posts data
  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      const { createClient } = await import("@/lib/supabase/client");
      const supabase = createClient();
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .order("created_at", { ascending: false });

      if (data) {
        const mappedPosts = data.map((post: any) => ({
          id: post.id,
          title: language === "en" ? post.title_en : post.title_ar,
          description:
            language === "en" ? post.description_en : post.description_ar,
          category: language === "en" ? post.category_en : post.category_ar,
          image: post.image || "/imgBlog1.png", // Fallback
          date: new Date(post.created_at).toLocaleDateString(
            language === "en" ? "en-US" : "ar-EG",
            { year: "numeric", month: "short", day: "numeric" }
          ),
          readTime: language === "en" ? post.read_time_en : post.read_time_ar,
          author: post.author || "Admin",
          slug: post.slug,
          // Store raw for filtering if needed
          raw: post,
        }));
        setBlogPosts(mappedPosts);
      }
      setLoading(false);
    };

    fetchPosts();
  }, [language]);

  // Filter posts
  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      activeCategory === (language === "en" ? "All Posts" : "جميع المقالات") ||
      post.category === activeCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  console.log(filteredPosts, "sakdkhashjkd");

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
          backgroundImage: "url('/Blogg.png')",
          backgroundSize: "100% 100%",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat",
        }}
      />

      <Header />

      {/* Hero Header Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="relative z-10 max-w-[1024px] mx-auto px-4 text-center">
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#05fa88] rounded-2xl mb-7"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="6" fill="#05FAFA88" />
            </svg>
            <span className="text-[#05fa88]">
              {language === "en" ? "Insights & Knowledge" : "رؤى ومعرفة"}
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="bg-gradient-to-r from-white to-[#999999] bg-clip-text text-transparent">
              {language === "en" ? "Our Blog" : "مدونتنا"}
            </span>
          </motion.h1>

          <motion.p
            className="text-white/80 text-lg max-w-[432px] mx-auto mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {language === "en"
              ? "Insights, trends, and best practices in software development"
              : "رؤى واتجاهات وأفضل الممارسات في تطوير البرمجيات"}
          </motion.p>

          {/* Search Bar */}
          <motion.div
            className="max-w-[672px] mx-auto relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-white/40" />
              <input
                type="text"
                placeholder={
                  language === "en"
                    ? "Search articles..."
                    : "ابحث عن المقالات..."
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 focus:border-[#009952]/50 rounded-2xl px-14 py-4 text-white placeholder:text-[#a0aec0] outline-none transition-colors"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-8">
        <div className="max-w-[1024px] mx-auto px-4">
          <motion.div
            className="flex flex-wrap gap-4 justify-center bg-[#112935] border border-white/10 rounded-2xl p-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2.5 rounded-xl transition-all ${
                  activeCategory === category
                    ? "bg-[#009952] text-white shadow-lg shadow-[#009952]/30"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16">
        <div className="max-w-[1024px] mx-auto px-4">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            layout
          >
            <AnimatePresence>
              {filteredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  className="group bg-[#112935] border border-white/10 rounded-2xl overflow-hidden hover:border-[#009952] hover:-translate-y-2 transition-all"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ delay: index * 0.1 }}
                  layout
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#112935] via-transparent to-transparent z-10" />
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute top-4 left-4 z-20">
                      <span
                        className={`px-3 py-1 rounded-full text-xs ${
                          post.category ===
                          (language === "en" ? "Technology" : "التقنية")
                            ? "bg-[#009952]"
                            : post.category ===
                              (language === "en"
                                ? "UI/UX Design"
                                : "تصميم UI/UX")
                            ? "bg-[#00b4d8]"
                            : post.category ===
                              (language === "en" ? "Business" : "الأعمال")
                            ? "bg-[#ff9500]"
                            : "bg-[#9d4edd]"
                        } text-white`}
                      >
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Meta Info */}
                    <div className="flex items-center gap-4 text-white/60 text-xs mb-3">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-white text-lg mb-2 line-clamp-2 group-hover:text-[#009952] transition-colors">
                      {post.title}
                    </h3>

                    {/* Description */}
                    <p className="text-white/70 text-sm mb-4 line-clamp-3">
                      {post.description}
                    </p>

                    {/* Author */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#04e77a] to-[#009952] flex items-center justify-center">
                          <span className="text-white text-xs font-bold">
                            {post.author
                              .split(" ")
                              .map((n: any[]) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <span className="text-white/80 text-sm">
                          {post.author}
                        </span>
                      </div>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="w-8 h-8 rounded-full border border-[#009952] text-[#009952] hover:bg-[#009952] hover:text-white flex items-center justify-center transition-all"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Load More Button */}
          {filteredPosts.length > 0 && (
            <motion.div
              className="text-center mt-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <button className="px-8 py-3 border-2 border-[#009952] text-[#009952] hover:bg-[#009952] hover:text-white rounded-lg transition-all">
                {language === "en" ? "Load More Articles" : "تحميل المزيد"}
              </button>
            </motion.div>
          )}

          {/* No Results */}
          {filteredPosts.length === 0 && (
            <motion.div
              className="text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p className="text-white/60 text-lg">
                {language === "en"
                  ? "No articles found matching your search."
                  : "لم يتم العثور على مقالات تطابق بحثك."}
              </p>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPage;
