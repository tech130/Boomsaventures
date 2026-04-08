import { SEOHead } from "@/components/SEOHead";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import BoomsaFooter from "@/components/Boomsafooter";
import type { BlogPost } from "@shared/api";

const CATEGORIES = ["All", "Influencer Marketing", "Performance", "Creative & Design", "SEO", "SMM", "Web Dev"];

function ArrowIcon() {
  return (
    <div className="relative flex items-center justify-center flex-shrink-0 w-[30px] h-[30px]">
      <div className="absolute inset-0 rounded-full bg-[#E7E7E7]/40" />
      <svg className="relative z-10" width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M13.4747 8.9341L7.54387 14.8649L6.56933 13.8904L12.5002 7.95957H7.27278V6.58136H14.8529V14.1615H13.4747V8.9341Z" fill="#4C4C4C" />
      </svg>
    </div>
  );
}

function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link to={`/blog/${post.id}`}>
      <div
        className="group rounded-[20px] overflow-hidden flex flex-col h-full cursor-pointer transition-transform duration-300 hover:-translate-y-1"
        style={{ background: "rgba(24,24,24,0.7)", border: "1px solid rgba(255,255,255,0.07)" }}
      >
        <div className="overflow-hidden h-[220px]">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col flex-1 p-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[11px] font-semibold tracking-wide uppercase" style={{ color: "#c1392b" }}>
              {post.category}
            </span>
            <span className="text-white/30 text-[12px]">{post.readTime}</span>
          </div>
          <h3 className="text-white text-[18px] font-bold font-urbanist leading-[1.3] mb-3 flex-1">
            {post.title}
          </h3>
          <p className="text-white/45 text-[13px] leading-[1.6] mb-5">{post.excerpt}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-[32px] h-[32px] rounded-full bg-[#2a2a2a] flex items-center justify-center text-white text-[12px] font-bold">
                {post.authorInitial || post.author[0]}
              </div>
              <div>
                <p className="text-white/70 text-[12px] font-medium">{post.author}</p>
                <p className="text-white/35 text-[11px]">{post.date}</p>
              </div>
            </div>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="opacity-40 group-hover:opacity-100 transition-opacity">
              <path d="M4 9H14M14 9L10 5M14 9L10 13" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/blogs?status=published");
        const data = await res.json();
        setPosts(data.posts ?? []);
      } catch {
        // fallback: empty
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const filtered =
    activeCategory === "All" ? posts : posts.filter((p) => p.category === activeCategory);

  const featured = filtered.find((p) => p.featured) ?? filtered[0];
  const rest = filtered.filter((p) => p.id !== featured?.id);

  return (
<>
      <SEOHead
        title="Blog – Boomsaventures | Marketing Insights & Growth Tips"
        description="Read the Boomsaventures blog for expert insights on performance marketing, paid ads, SEO, influencer marketing and social media growth."
        canonical="https://boomsaventures.com/blog"
        keywords="marketing blog, performance marketing tips, SEO insights, paid ads guide, social media"
      />
          <div className="w-full bg-[#131313] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-[140px] pb-[80px] px-6 md:px-[60px] max-w-[1440px] mx-auto">
        <div className="flex flex-col gap-4 max-w-[640px]">
          <span className="text-[12px] font-semibold tracking-[0.2em] uppercase" style={{ color: "#c1392b" }}>
            BOOMSA Insights
          </span>
          <h1 className="text-[48px] md:text-[72px] font-bold text-white leading-[1.05] tracking-tight font-urbanist">
            Ideas that{" "}
            <span style={{ background: "linear-gradient(90deg, #e25f4d, #bb1d1d)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              ignite
            </span>{" "}
            growth.
          </h1>
          <p className="text-white/50 text-[16px] leading-[1.7]">
            Strategy, creativity, and performance marketing — unpacked by the BOOMSA team.
          </p>
        </div>
      </section>

      {/* Category filters */}
      <section className="px-6 md:px-[60px] max-w-[1440px] mx-auto pb-[48px]">
        <div className="flex flex-wrap gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-[18px] py-[8px] rounded-full text-[13px] font-medium transition-all duration-200"
              style={
                activeCategory === cat
                  ? { background: "linear-gradient(135deg, #e25f4d, #bb1d1d)", color: "#fff", border: "1px solid transparent" }
                  : { background: "transparent", color: "rgba(255,255,255,0.55)", border: "1px solid rgba(255,255,255,0.12)" }
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {loading ? (
        <section className="px-6 md:px-[60px] max-w-[1440px] mx-auto pb-[72px]">
          <div className="text-white/25 text-[14px] text-center py-24">Loading posts…</div>
        </section>
      ) : (
        <>
          {/* Featured */}
          {featured && (
            <section className="px-6 md:px-[60px] max-w-[1440px] mx-auto pb-[72px]">
              <Link to={`/blog/${featured.id}`}>
                <div
                  className="relative rounded-[24px] overflow-hidden group cursor-pointer"
                  style={{ border: "1px solid rgba(255,255,255,0.07)" }}
                >
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="w-full h-[400px] md:h-[540px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, rgba(10,10,10,0.97) 0%, rgba(10,10,10,0.6) 50%, transparent 100%)" }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                    <div className="flex items-center gap-3 mb-4">
                      <span
                        className="px-[12px] py-[4px] rounded-full text-[11px] font-semibold tracking-wide"
                        style={{ background: "linear-gradient(135deg, #e25f4d, #bb1d1d)", color: "#fff" }}
                      >
                        {featured.category}
                      </span>
                      <span className="text-white/40 text-[13px]">{featured.readTime}</span>
                    </div>
                    <h2 className="text-white text-[28px] md:text-[40px] font-bold font-urbanist leading-[1.1] max-w-[700px] mb-4">
                      {featured.title}
                    </h2>
                    <p className="text-white/55 text-[15px] leading-[1.6] max-w-[600px] mb-6">{featured.excerpt}</p>
                    <div className="flex items-center gap-4">
                      <div className="w-[36px] h-[36px] rounded-full bg-[#2a2a2a] flex items-center justify-center text-white text-[13px] font-bold">
                        {featured.authorInitial || featured.author[0]}
                      </div>
                      <div>
                        <p className="text-white text-[13px] font-semibold">{featured.author}</p>
                        <p className="text-white/40 text-[12px]">{featured.date}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </section>
          )}

          {/* Grid */}
          {rest.length > 0 && (
            <section className="px-6 md:px-[60px] max-w-[1440px] mx-auto pb-[100px]">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rest.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </section>
          )}

          {filtered.length === 0 && (
            <section className="px-6 md:px-[60px] max-w-[1440px] mx-auto pb-[100px]">
              <div className="text-white/25 text-[14px] text-center py-24">No posts in this category yet.</div>
            </section>
          )}
        </>
      )}

      {/* Newsletter */}
      <section className="px-6 md:px-[60px] max-w-[1440px] mx-auto pb-[100px]">
        <div
          className="rounded-[24px] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8"
          style={{ background: "linear-gradient(135deg, rgba(193,57,43,0.15) 0%, rgba(30,30,30,0.8) 100%)", border: "1px solid rgba(193,57,43,0.25)" }}
        >
          <div className="max-w-[480px]">
            <h3 className="text-white text-[28px] md:text-[36px] font-bold font-urbanist mb-3">Stay ahead of the curve.</h3>
            <p className="text-white/50 text-[15px] leading-[1.6]">
              Get BOOMSA's latest insights on marketing, growth, and creative strategy delivered to your inbox.
            </p>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 md:w-[280px] px-5 py-3 rounded-full text-white text-[14px] placeholder-white/30 outline-none"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
            />
            <button className="flex items-center gap-2 pl-[20px] pr-[6px] py-[6px] bg-white rounded-[24px] border border-[#C5C5C5] whitespace-nowrap hover:bg-white/90 transition-colors">
              <span className="text-[#454444] text-[14px] font-semibold font-urbanist">Subscribe</span>
              <ArrowIcon />
            </button>
          </div>
        </div>
      </section>

      <BoomsaFooter />
    </div>
    </>
  );
}
