import React, { useState, useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Calendar,
  User,
  MessageSquare,
  Play,
  ArrowLeft,
  Clock,
  Bookmark,
  Share2,
  Check,
  Sparkles,
  Type,
} from "lucide-react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Facebook01Icon,
  InstagramIcon,
  TwitterIcon,
  Linkedin01Icon,
} from "@hugeicons/core-free-icons";

import blogList from "../utilis/blogdata";
import img from "../assets/images/blog/single/01.jpg";
import Popularpost from "../Shop/Popularpost";
import TagList from "../Shop/TagList";

const FONT_LINK =
  "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap";

const serif = "font-['Instrument_Serif',Georgia,serif]";
const sans = "font-['Hanken_Grotesk',system-ui,sans-serif]";

const BlogPage = () => {
  const { id } = useParams();
  const [copied, setCopied] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [fontSize, setFontSize] = useState("normal"); // 'normal' | 'large'

  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_LINK}"]`)) return;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = FONT_LINK;
    document.head.appendChild(l);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const post = useMemo(() => {
    return blogList.find((item) => String(item.id) === String(id));
  }, [id]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!post) {
    return (
      <div
        className={`${sans} min-h-screen flex flex-col items-center justify-center bg-[#0d0910] text-white gap-4`}
      >
        <h2 className={`${serif} text-4xl italic`}>Article not found.</h2>
        <Link
          to="/blog"
          className="text-[11px] uppercase tracking-[0.2em] font-semibold px-7 py-3 border border-[#d9b55f] bg-[#d9b55f] text-[#0d0910] hover:bg-transparent hover:text-[#d9b55f] transition-colors"
        >
          Return to Journal
        </Link>
      </div>
    );
  }

  return (
    <div
      className={`${sans} bg-[#0d0910] min-h-screen text-[#f4f1f8] selection:bg-[#c4a1f5] selection:text-[#0d0910]`}
      style={{
        background:
          "radial-gradient(ellipse 65% 45% at 50% 0%, rgba(196,161,245,0.08), transparent 72%), #0d0910",
      }}
    >
      {/* ── Top Reading Progress Bar ── */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#c4a1f5] origin-left z-50"
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        {/* Navigation Breadcrumb Bar */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.12]">
          <Link
            to="/blog"
            className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-medium text-white/55 hover:text-[#c4a1f5] transition-colors"
          >
            <ArrowLeft
              size={15}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span>Back to Journal</span>
          </Link>

          {/* Quick Reader Controls */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() =>
                setFontSize((prev) => (prev === "normal" ? "large" : "normal"))
              }
              title="Toggle reading text size"
              className={`p-2 border text-xs flex items-center gap-1 transition-colors ${
                fontSize === "large"
                  ? "bg-[#c4a1f5]/15 border-[#c4a1f5] text-[#c4a1f5]"
                  : "bg-[#150f1a] border-white/[0.12] text-white/55 hover:text-white"
              }`}
            >
              <Type size={14} />
              <span className="font-medium">
                {fontSize === "large" ? "120%" : "100%"}
              </span>
            </button>

            <button
              onClick={() => setIsBookmarked(!isBookmarked)}
              title="Bookmark article"
              className={`p-2 border transition-colors ${
                isBookmarked
                  ? "bg-[#d9b55f] text-[#0d0910] border-[#d9b55f]"
                  : "bg-[#150f1a] border-white/[0.12] text-white/55 hover:text-white"
              }`}
            >
              <Bookmark
                size={15}
                className={isBookmarked ? "fill-[#0d0910]" : ""}
              />
            </button>

            <button
              onClick={handleCopyLink}
              title="Copy article link"
              className="p-2 border border-white/[0.12] bg-[#150f1a] text-white/55 hover:text-[#c4a1f5] hover:border-[#c4a1f5] transition-colors flex items-center gap-1 text-xs"
            >
              {copied ? (
                <Check size={15} className="text-[#c4a1f5]" />
              ) : (
                <Share2 size={15} />
              )}
              {copied && (
                <span className="text-[10px] text-[#c4a1f5] font-medium">
                  Copied!
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* ── Main Editorial Content ── */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-8"
          >
            {/* Header Meta */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <span className="bg-[#c4a1f5]/10 text-[#c4a1f5] border border-[#c4a1f5]/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em]">
                  {post?.category || "Insight"}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-white/50">
                  <Clock size={13} className="text-[#c4a1f5]" />4 min read
                </span>
              </div>

              <h1
                className={`${serif} text-4xl sm:text-5xl md:text-6xl font-normal italic text-white leading-[1.06] tracking-[-0.02em]`}
              >
                {post?.title}
              </h1>

              {/* Author & Timestamp Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 py-5 border-y border-white/[0.12] mt-6">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-[#150f1a] border border-[#c4a1f5]/50 flex items-center justify-center">
                    <User size={18} className="text-[#c4a1f5]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white tracking-wide">
                      {post?.metaList?.[0]?.text || "Senior Contributor"}
                    </p>
                    <p className="text-[11px] text-white/45">
                      Staff Editor &amp; Analyst
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-white/50">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-[#c4a1f5]" />
                    {post?.metaList?.[1]?.text}
                  </span>
                  <span className="text-white/20">·</span>
                  <span className="flex items-center gap-1.5">
                    <MessageSquare size={13} className="text-[#d9b55f]" />
                    {post?.commentCount || 0} Comments
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Image Stage */}
            <div className="relative aspect-[16/9] w-full overflow-hidden mb-10 border border-white/[0.12] bg-[#150f1a] group">
              <img
                src={post?.imgUrl}
                alt={post?.imgAlt || post?.title}
                className="object-cover w-full h-full saturate-[0.9] group-hover:saturate-100 group-hover:scale-105 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0910]/60 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Executive Summary Callout */}
            <div className="mb-10 p-6 bg-[#150f1a] border border-[#c4a1f5]/25">
              <div className="flex items-center gap-2 text-[#c4a1f5] font-semibold text-[10px] uppercase tracking-[0.22em] mb-3">
                <Sparkles size={13} />
                Executive Summary
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-white/65 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-[#d9b55f] font-bold">›</span>
                  High-converting layouts prioritize frictionless navigation and
                  typographic clarity.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#d9b55f] font-bold">›</span>
                  Cohesive color schemes build persistent brand recall and lower
                  cognitive strain.
                </li>
              </ul>
            </div>

            {/* Reading Body */}
            <div
              className={`max-w-none space-y-6 transition-all duration-200 ${
                fontSize === "large"
                  ? "text-base sm:text-lg leading-[2.05]"
                  : "text-sm sm:text-base leading-[1.9]"
              } text-white/70`}
            >
              <p
                className={`${serif} first-letter:text-5xl first-letter:italic first-letter:text-[#c4a1f5] first-letter:float-left first-letter:mr-3 first-letter:leading-none text-white/85`}
              >
                {post?.desc ||
                  "Serenity has taken possession of my entire soul, like these sweet mornings of spring which I enjoy with my whole heart."}
              </p>

              <p>
                In an era dominated by superficial impressions, long-term
                product loyalty is earned through micro-craftsmanship. Every
                interaction—from how smoothly an image scales on hover to the
                subtle contrast of a secondary text caption—signals intent and
                respect for the reader's attention.
              </p>

              {/* Pull-Quote */}
              <blockquote className="my-10 relative p-6 sm:p-8 bg-[#150f1a] border-l-2 border-[#c4a1f5]">
                <p
                  className={`${serif} text-2xl sm:text-3xl italic text-white leading-snug m-0`}
                >
                  “Simplicity is not the absence of clutter, that's a
                  consequence of simplicity. Simplicity is describing the
                  purpose and place of an object.”
                </p>
                <cite className="block mt-4 text-[10px] font-semibold text-[#d9b55f] uppercase tracking-[0.22em] not-italic">
                  — Design Philosophy Editorial Team
                </cite>
              </blockquote>

              <p>
                When establishing scalable systems, companies frequently mistake
                complexity for rigor. Modular tokens, consistent vertical
                rhythm, and empathetic color boundaries consistently yield
                higher conversion than cluttered feature sets.
              </p>

              {/* Video Embed Container */}
              <div className="relative w-full overflow-hidden my-10 group border border-white/[0.12] aspect-video bg-[#150f1a]">
                <img
                  src={img}
                  alt="Post supporting media"
                  className="w-full h-full object-cover opacity-75 group-hover:opacity-95 transition-opacity duration-300"
                />
                <a
                  href="https://youtu.be/IaZzh7pI5DE?si=1GL_rv3piLEW5jFR"
                  target="_blank"
                  rel="noreferrer"
                  className="absolute inset-0 flex items-center justify-center bg-[#0d0910]/40 group-hover:bg-[#0d0910]/60 transition-colors"
                >
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-16 h-16 rounded-full bg-[#d9b55f] text-[#0d0910] flex items-center justify-center pl-1"
                  >
                    <Play size={22} fill="currentColor" />
                  </motion.div>
                </a>
              </div>

              <p>
                As digital products continue to converge toward standardized
                frameworks, true differentiation relies on narrative pacing and
                emotional coherence. When design decisions support the narrative
                rather than fighting for spotlight, the whole ecosystem thrives.
              </p>
            </div>

            {/* Author Signature Box */}
            <div className="mt-12 p-6 border border-white/[0.12] bg-[#150f1a] flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-[#0d0910] border border-[#c4a1f5]/45 flex items-center justify-center text-[#c4a1f5] font-semibold text-base flex-shrink-0">
                {post?.metaList?.[0]?.text?.slice(0, 2) || "AU"}
              </div>
              <div>
                <h4 className="text-sm font-medium text-white">
                  Written by {post?.metaList?.[0]?.text || "The Editorial Team"}
                </h4>
                <p className="text-xs text-white/50 mt-1 leading-relaxed">
                  Specializing in digital strategy, design systems, and product
                  innovation across modern e-commerce and consumer technology.
                </p>
              </div>
            </div>

            {/* Tags & Social Share Footer */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 pt-8 mt-10 border-t border-white/[0.12]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-semibold text-white/45 mr-1 uppercase tracking-[0.2em]">
                  Filed under:
                </span>
                {["Runway", "Streetwear", "Design Systems"].map((tag) => (
                  <span
                    key={tag}
                    className="py-1 px-3 bg-[#150f1a] hover:bg-[#c4a1f5]/15 border border-white/[0.12] hover:border-[#c4a1f5]/40 text-[10px] uppercase tracking-[0.16em] text-white/65 hover:text-[#c4a1f5] cursor-pointer transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-semibold text-white/45 mr-1 uppercase tracking-[0.2em]">
                  Share:
                </span>
                {[
                  TwitterIcon,
                  Linkedin01Icon,
                  Facebook01Icon,
                  InstagramIcon,
                ].map((Icon, idx) => (
                  <button
                    key={idx}
                    className="p-2 bg-[#150f1a] border border-white/[0.12] text-white/55 hover:border-[#c4a1f5] hover:text-[#c4a1f5] transition-colors"
                  >
                    <HugeiconsIcon icon={Icon} size={15} />
                  </button>
                ))}
              </div>
            </div>
          </motion.article>

          {/* ── Sticky Sidebar ── */}
          <aside className="lg:col-span-4 flex flex-col gap-8 lg:sticky lg:top-24">
            <div className="p-6 border border-white/[0.12] bg-[#150f1a]">
              <div className="flex items-center gap-2.5 mb-6">
                <span className="w-1 h-4 bg-[#c4a1f5] inline-block" />
                <h3
                  className={`${serif} text-2xl italic font-normal text-white`}
                >
                  Trending Posts
                </h3>
              </div>
              <Popularpost />

              <div className="h-px w-full bg-white/[0.1] my-8" />

              <div className="flex items-center gap-2.5 mb-6">
                <span className="w-1 h-4 bg-[#d9b55f] inline-block" />
                <h3
                  className={`${serif} text-2xl italic font-normal text-white`}
                >
                  Popular Topics
                </h3>
              </div>
              <TagList />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
