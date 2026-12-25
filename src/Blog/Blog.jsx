import React, { useState, useMemo, useEffect } from "react";
import HeroBanner from "../components/HeroBanner";
import blogList from "../utilis/blogdata";
import { Link } from "react-router-dom";
import {
  User,
  Calendar,
  MessageSquare,
  ArrowUpRight,
  Search,
  Sparkles,
  Clock,
  TrendingUp,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const FONT_LINK =
  "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap";

const serif = "font-['Instrument_Serif',Georgia,serif]";
const sans = "font-['Hanken_Grotesk',system-ui,sans-serif]";
const ease = [0.16, 1, 0.3, 1];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemAnim = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

const Blog = () => {
  const [bdata] = useState(blogList);
  const [selectedTag, setSelectedTag] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_LINK}"]`)) return;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = FONT_LINK;
    document.head.appendChild(l);
  }, []);

  const categories = useMemo(() => {
    const tags = new Set(["All"]);
    bdata.forEach((b) => {
      if (b.category) tags.add(b.category);
    });
    if (tags.size <= 1) {
      return [
        "All",
        "Trends",
        "Style Guides",
        "Tech & Gear",
        "Lifestyle",
        "Buying Advice",
      ];
    }
    return Array.from(tags);
  }, [bdata]);

  const filteredPosts = useMemo(() => {
    return bdata.filter((item) => {
      const matchesSearch =
        item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.desc?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTag =
        selectedTag === "All" ||
        item.category?.toLowerCase() === selectedTag.toLowerCase();
      return matchesSearch && matchesTag;
    });
  }, [bdata, searchQuery, selectedTag]);

  const featuredPost = bdata[0];
  const regularPosts =
    searchQuery || selectedTag !== "All"
      ? filteredPosts
      : filteredPosts.slice(1);

  return (
    <div
      className={`${sans} bg-[#0d0910] min-h-screen text-[#f4f1f8] selection:bg-[#c4a1f5] selection:text-[#0d0910]`}
      style={{
        background:
          "radial-gradient(ellipse 65% 45% at 50% 0%, rgba(196,161,245,0.08), transparent 72%), #0d0910",
      }}
    >
      <HeroBanner title="Our Journal" page="Blog" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        {/* Header Title & Subtitle */}
        <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 border border-[#c4a1f5]/35 bg-[#c4a1f5]/10 text-[#c4a1f5] text-[10px] font-medium tracking-[0.26em] uppercase mb-5"
          >
            <Sparkles size={12} />
            Editorial Stories &amp; Insights
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className={`${serif} text-4xl sm:text-5xl md:text-6xl font-normal text-white tracking-[-0.02em]`}
          >
            The Curated <span className="italic text-[#c4a1f5]">Digest.</span>
          </motion.h2>
          <p className="mt-3 text-white/50 text-xs sm:text-sm leading-relaxed">
            In-depth guides, trend breakdowns, and behind-the-scenes
            perspectives from industry specialists.
          </p>
        </div>

        {/* ── Search & Filter Bar ── */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12 bg-[#150f1a] border border-white/[0.12] p-3">
          {/* Tag Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-1">
            {categories.map((cat) => {
              const active = selectedTag === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedTag(cat)}
                  className={`flex-shrink-0 px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-medium transition-colors duration-200 select-none border ${
                    active
                      ? "bg-[#c4a1f5] text-[#0d0910] border-[#c4a1f5] font-semibold"
                      : "bg-transparent text-white/60 hover:text-white border-white/[0.12] hover:border-white/30"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Quick Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/35" />
            <input
              type="text"
              placeholder="Search articles…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-8 py-2.5 bg-[#0d0910] border border-white/[0.12] text-xs text-white placeholder:text-white/30 outline-none focus:border-[#c4a1f5] transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white/40 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* ── Large Featured Headline Story ── */}
        {!searchQuery && selectedTag === "All" && featuredPost && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-14"
          >
            <Link to={`/blog/${featuredPost.id}`} className="group block">
              <div className="relative overflow-hidden border border-white/[0.12] bg-[#150f1a] hover:border-[#c4a1f5]/50 transition-colors duration-500 grid grid-cols-1 lg:grid-cols-12">
                {/* Media Image half */}
                <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[420px] overflow-hidden bg-[#0d0910]">
                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-transparent via-[#0d0910]/20 to-[#150f1a] z-10" />
                  <img
                    src={featuredPost.imgUrl}
                    alt={featuredPost.imgAlt}
                    className="w-full h-full object-cover saturate-[0.88] group-hover:saturate-100 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                    <span className="px-3 py-1 bg-[#d9b55f] text-[#0d0910] text-[10px] font-semibold uppercase tracking-[0.2em] flex items-center gap-1.5">
                      <TrendingUp size={12} />
                      Featured Story
                    </span>
                  </div>
                </div>

                {/* Content half */}
                <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-3 text-[10px] text-[#c4a1f5] font-medium uppercase tracking-[0.2em] mb-4">
                    <span className="flex items-center gap-1.5">
                      <User size={12} />
                      {featuredPost.metaList?.[0]?.text || "Editor's Pick"}
                    </span>
                    <span className="text-white/20">·</span>
                    <span className="flex items-center gap-1.5 text-white/45">
                      <Calendar size={12} />
                      {featuredPost.metaList?.[1]?.text}
                    </span>
                  </div>

                  <h3
                    className={`${serif} text-3xl sm:text-4xl font-normal italic text-white group-hover:text-[#c4a1f5] transition-colors leading-[1.08] mb-4`}
                  >
                    {featuredPost.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-white/55 leading-relaxed line-clamp-3 mb-6">
                    {featuredPost.desc}
                  </p>

                  <div className="flex items-center justify-between pt-6 border-t border-white/[0.12] mt-auto">
                    <div className="flex items-center gap-2 text-[11px] text-white/45">
                      <Clock size={13} className="text-[#c4a1f5]" />
                      <span>5 min read</span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#d9b55f] group-hover:text-white transition-colors">
                      Read Full Article
                      <ArrowUpRight
                        size={15}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* ── Magazine Grid ── */}
        <AnimatePresence mode="wait">
          {regularPosts.length > 0 ? (
            <motion.div
              key={`${selectedTag}-${searchQuery}`}
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {regularPosts.map((item) => (
                <motion.div variants={itemAnim} key={item.id}>
                  <Link to={`/blog/${item.id}`} className="group block h-full">
                    <div className="h-full flex flex-col overflow-hidden border border-white/[0.12] hover:border-[#c4a1f5]/50 bg-[#150f1a] transition-colors duration-300">
                      {/* Image Block */}
                      <div className="relative overflow-hidden h-60 bg-[#0d0910]">
                        <div className="absolute inset-0 bg-gradient-to-t from-[#150f1a] via-transparent to-transparent z-10 opacity-85" />
                        <img
                          src={item.imgUrl}
                          alt={item.imgAlt}
                          loading="lazy"
                          className="object-cover w-full h-full saturate-[0.86] group-hover:saturate-100 group-hover:scale-105 transition-all duration-700 ease-out"
                        />

                        {/* Top Badges */}
                        <div className="absolute top-3.5 left-3.5 z-20 flex items-center justify-between w-[calc(100%-1.75rem)]">
                          <span className="bg-[#0d0910]/85 backdrop-blur-md px-2.5 py-1 text-[10px] font-medium text-white uppercase tracking-[0.16em] border border-white/[0.12] flex items-center gap-1.5">
                            <Calendar size={11} className="text-[#c4a1f5]" />
                            {item.metaList?.[1]?.text}
                          </span>

                          <span className="bg-[#0d0910]/85 backdrop-blur-md text-[#d9b55f] border border-white/[0.12] px-2.5 py-1 text-[10px] font-medium flex items-center gap-1.5">
                            <MessageSquare size={11} />
                            {item.commentCount || 0}
                          </span>
                        </div>
                      </div>

                      {/* Content Area */}
                      <div className="p-6 flex flex-col flex-grow">
                        <div className="flex items-center gap-2 text-[#c4a1f5] text-[10px] font-medium uppercase tracking-[0.2em] mb-2.5">
                          <User size={12} />
                          <span>{item.metaList?.[0]?.text}</span>
                        </div>

                        <h3
                          className={`${serif} text-2xl font-normal text-white group-hover:text-[#c4a1f5] transition-colors duration-200 leading-snug mb-3 line-clamp-2`}
                        >
                          {item.title}
                        </h3>

                        <p className="text-xs text-white/50 leading-relaxed mb-6 flex-grow line-clamp-3">
                          {item.desc}
                        </p>

                        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#d9b55f] font-semibold pt-4 border-t border-white/[0.1] mt-auto group-hover:text-white transition-colors">
                          <span className="flex items-center gap-1.5">
                            Read Story
                            <ArrowUpRight
                              size={14}
                              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                            />
                          </span>
                          <span className="text-[10px] text-white/40 font-normal normal-case tracking-normal">
                            3 min read
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center border border-white/[0.12] bg-[#150f1a]">
              <p className={`${serif} text-3xl italic text-white`}>
                No articles found.
              </p>
              <p className="text-white/45 text-xs mt-2">
                Try searching for different keywords or clear the category
                filter.
              </p>
              <button
                onClick={() => {
                  setSelectedTag("All");
                  setSearchQuery("");
                }}
                className="mt-6 px-7 py-3 text-[10px] uppercase tracking-[0.2em] font-semibold border border-[#d9b55f] bg-[#d9b55f] text-[#0d0910] hover:bg-transparent hover:text-[#d9b55f] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Blog;
