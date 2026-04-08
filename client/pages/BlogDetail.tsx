import { SEOHead } from "@/components/SEOHead";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import BoomsaFooter from "@/components/Boomsafooter";
import type { BlogPost } from "@shared/api";

// Simple markdown → HTML renderer (no extra deps)
function renderMarkdown(md: string): string {
  return md
    .replace(/^## (.+)$/gm, '<h2 class="md-h2">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 class="md-h3">$3</h3>'.replace("$3", "$1"))
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/^- (.+)$/gm, "<li>$1</li>")
    .replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul class="md-ul">${m}</ul>`)
    .split(/\n\n+/)
    .map((block) => {
      if (block.startsWith("<h2") || block.startsWith("<h3") || block.startsWith("<ul")) return block;
      return `<p class="md-p">${block.replace(/\n/g, " ")}</p>`;
    })
    .join("\n");
}

export default function BlogDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [related, setRelated] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/blogs/${id}`);
        if (!res.ok) { setNotFound(true); return; }
        const data = await res.json();
        setPost(data.post);

        // Fetch related posts (same category)
        const relRes = await fetch(`/api/blogs?status=published`);
        const relData = await relRes.json();
        setRelated(
          (relData.posts as BlogPost[])
            .filter((p) => p.id !== data.post.id && p.category === data.post.category)
            .slice(0, 3)
        );
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <div className="w-full bg-[#131313] min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <p className="text-white/30 text-[15px]">Loading…</p>
        </div>
      </div>
    );
  }

  if (notFound || !post) {
    return (
      <div className="w-full bg-[#131313] min-h-screen">
        <Navbar />
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <p className="text-white/60 text-[18px] font-bold">Post not found.</p>
          <Link to="/blog" className="text-[#e25f4d] text-[14px] hover:underline">← Back to Blog</Link>
        </div>
      </div>
    );
  }

  return (
<>
      <SEOHead
        title={post ? `${post.title} – Boomsaventures Blog` : "Blog – Boomsaventures"}
        description={post ? (post.excerpt || post.title) : "Read the latest insights from Boomsaventures."}
        canonical={post ? `https://boomsaventures.com/blog/${post.id}` : "https://boomsaventures.com/blog"}
        ogImage={post?.image || "https://boomsaventures.com/blogo.svg"}
      />
          <div className="w-full bg-[#131313] min-h-screen">
      <Navbar />

      <style>{`
        .md-h2 { color: #fff; font-size: 1.5rem; font-weight: 700; margin: 2rem 0 0.75rem; line-height: 1.3; font-family: 'Urbanist', sans-serif; }
        .md-h3 { color: #e2e2e2; font-size: 1.15rem; font-weight: 600; margin: 1.5rem 0 0.5rem; }
        .md-p  { color: rgba(255,255,255,0.68); line-height: 1.85; margin: 0.75rem 0; font-size: 1.05rem; }
        .md-ul { padding-left: 1.5rem; margin: 0.75rem 0; list-style-type: disc; }
        .md-ul li { color: rgba(255,255,255,0.68); margin: 0.35rem 0; line-height: 1.7; font-size: 1.05rem; }
        .md-p strong, .md-ul li strong { color: #fff; }
      `}</style>

      {/* Cover */}
      <div className="relative w-full h-[400px] md:h-[520px] mt-[72px] overflow-hidden">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(19,19,19,0.2) 0%, rgba(19,19,19,0.85) 80%, #131313 100%)" }} />
      </div>

      {/* Article */}
      <article className="max-w-[760px] mx-auto px-6 md:px-8 pb-[80px]" style={{ marginTop: "-80px", position: "relative", zIndex: 1 }}>
        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span
            className="px-[12px] py-[4px] rounded-full text-[11px] font-semibold tracking-wide"
            style={{ background: "linear-gradient(135deg, #e25f4d, #bb1d1d)", color: "#fff" }}
          >
            {post.category}
          </span>
          <span className="text-white/40 text-[13px]">{post.readTime}</span>
          <span className="text-white/25 text-[13px]">·</span>
          <span className="text-white/40 text-[13px]">{post.views.toLocaleString()} views</span>
        </div>

        {/* Title */}
        <h1 className="text-white text-[32px] md:text-[48px] font-bold font-urbanist leading-[1.1] mb-6 tracking-tight">
          {post.title}
        </h1>

        {/* Author row */}
        <div className="flex items-center gap-4 mb-10 pb-8" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="w-[44px] h-[44px] rounded-full bg-gradient-to-br from-[#e25f4d] to-[#bb1d1d] flex items-center justify-center text-white text-[16px] font-bold flex-shrink-0">
            {post.authorInitial || post.author[0]}
          </div>
          <div>
            <p className="text-white text-[14px] font-semibold">{post.author}</p>
            <p className="text-white/40 text-[13px]">{post.date}</p>
          </div>
          <div className="ml-auto">
            <Link
              to="/blog"
              className="text-white/35 text-[13px] hover:text-white/60 transition-colors flex items-center gap-1.5"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M19 12H5M5 12L12 19M5 12L12 5" />
              </svg>
              All Posts
            </Link>
          </div>
        </div>

        {/* Excerpt (lead) */}
        {post.excerpt && (
          <p className="text-white/75 text-[18px] leading-[1.75] mb-8 font-medium" style={{ borderLeft: "3px solid #e25f4d", paddingLeft: "1.25rem" }}>
            {post.excerpt}
          </p>
        )}

        {/* Content */}
        {post.content ? (
          <div dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }} />
        ) : (
          <p className="text-white/40 text-[15px] italic">No content yet.</p>
        )}

        {/* Tags / share row */}
        <div className="flex items-center justify-between mt-14 pt-8 flex-wrap gap-4" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <span
            className="px-[14px] py-[6px] rounded-full text-[12px] font-semibold"
            style={{ background: "rgba(193,57,43,0.12)", color: "#e25f4d", border: "1px solid rgba(193,57,43,0.25)" }}
          >
            {post.category}
          </span>
          <div className="flex items-center gap-3">
            <span className="text-white/30 text-[13px]">Share</span>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/30 hover:text-white/70 transition-colors"
              title="Share on X"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.259 5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/30 hover:text-white/70 transition-colors"
              title="Share on LinkedIn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>
      </article>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="px-6 md:px-[60px] max-w-[1440px] mx-auto pb-[100px]">
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }} className="pt-14">
            <h2 className="text-white text-[24px] font-bold font-urbanist mb-8">More in {post.category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link to={`/blog/${p.id}`} key={p.id}>
                  <div
                    className="group rounded-[20px] overflow-hidden cursor-pointer transition-transform duration-300 hover:-translate-y-1"
                    style={{ background: "rgba(24,24,24,0.7)", border: "1px solid rgba(255,255,255,0.07)" }}
                  >
                    <div className="overflow-hidden h-[180px]">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className="p-5">
                      <span className="text-[11px] font-semibold tracking-wide uppercase" style={{ color: "#c1392b" }}>{p.category}</span>
                      <h3 className="text-white text-[16px] font-bold font-urbanist leading-[1.3] mt-2 mb-2">{p.title}</h3>
                      <p className="text-white/40 text-[12px]">{p.author} · {p.date}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <BoomsaFooter />
    </div>
    </>
  );
}
