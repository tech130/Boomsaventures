import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import type { BlogPost, CreateBlogPost, UpdateBlogPost, CaseStudy, CreateCaseStudy, UpdateCaseStudy, CaseStudyThumbnail } from "@shared/api";

// ─── Constants ────────────────────────────────────────────────────────────────
const API = "/api/blogs";
const CS_API = "/api/case-studies";
const CATEGORIES = [
  "Influencer Marketing",
  "Performance",
  "Creative & Design",
  "SEO",
  "SMM",
  "Web Dev",
];
const AUTHORS = ["Arjun Mehta", "Priya Sharma", "Leila Nasser"];

type Tab = "posts" | "new" | "edit" | "case-studies" | "cs-new" | "cs-edit";
type ImageMode = "upload" | "url";

interface FormState extends CreateBlogPost {
  imageFile?: File | null;
}

const EMPTY_FORM: FormState = {
  title: "",
  excerpt: "",
  content: "",
  category: CATEGORIES[0],
  author: AUTHORS[0],
  image: "",
  status: "draft",
  featured: false,
  imageFile: null,
};

// ─── Shared input styles ──────────────────────────────────────────────────────
const IS = { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" };
const onF = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
  (e.currentTarget.style.border = "1px solid rgba(193,57,43,0.6)");
const onB = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
  (e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)");

// ─── Markdown preview renderer ────────────────────────────────────────────────
function mdPreview(md: string): string {
  return md
    .replace(/^## (.+)$/gm, '<h2 style="color:#fff;font-size:1.25rem;font-weight:700;margin:1.5rem 0 0.5rem;font-family:Urbanist,sans-serif">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 style="color:#e2e2e2;font-size:1rem;font-weight:600;margin:1.25rem 0 0.4rem">$1</h3>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" style="color:#e25f4d;text-decoration:underline" target="_blank">$1</a>')
    .replace(/!\[(.+?)\]\((.+?)\)/g, '<img src="$2" alt="$1" style="max-width:100%;border-radius:8px;margin:0.75rem 0" />')
    .replace(/\*\*(.+?)\*\*/g, '<strong style="color:#fff">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^- (.+)$/gm, '<li style="margin:0.25rem 0;color:rgba(255,255,255,0.7)">$1</li>')
    .replace(/(<li.*<\/li>\n?)+/g, (m) => `<ul style="padding-left:1.5rem;margin:0.5rem 0">${m}</ul>`)
    .replace(/\n\n/g, '</p><p style="color:rgba(255,255,255,0.65);line-height:1.75;margin:0.75rem 0">')
    .replace(/^(?!<)/, '<p style="color:rgba(255,255,255,0.65);line-height:1.75;margin:0.75rem 0">')
    .concat("</p>");
}

// ─── Rich Toolbar ─────────────────────────────────────────────────────────────
function RichToolbar({
  taRef,
  value,
  onChange,
}: {
  taRef: React.RefObject<HTMLTextAreaElement>;
  value: string;
  onChange: (v: string) => void;
}) {
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkText, setLinkText] = useState("");
  const [linkUrl, setLinkUrl] = useState("");

  const wrap = (before: string, after: string, ph = "text") => {
    const ta = taRef.current;
    if (!ta) return;
    const s = ta.selectionStart, e = ta.selectionEnd;
    const sel = value.slice(s, e) || ph;
    const next = value.slice(0, s) + before + sel + after + value.slice(e);
    onChange(next);
    setTimeout(() => { ta.focus(); ta.setSelectionRange(s + before.length, s + before.length + sel.length); }, 0);
  };

  const insert = (text: string) => {
    const ta = taRef.current;
    if (!ta) return;
    const s = ta.selectionStart;
    const next = value.slice(0, s) + text + value.slice(s);
    onChange(next);
    setTimeout(() => { ta.focus(); ta.setSelectionRange(s + text.length, s + text.length); }, 0);
  };

  const linePrefix = (prefix: string) => {
    const ta = taRef.current;
    if (!ta) return;
    const s = ta.selectionStart;
    const ls = value.lastIndexOf("\n", s - 1) + 1;
    const next = value.slice(0, ls) + prefix + value.slice(ls);
    onChange(next);
    setTimeout(() => { ta.focus(); ta.setSelectionRange(s + prefix.length, s + prefix.length); }, 0);
  };

  const insertLink = () => {
    if (!linkUrl) return;
    insert(`[${linkText || linkUrl}](${linkUrl})`);
    setLinkOpen(false); setLinkText(""); setLinkUrl("");
  };

  const BTN = "px-2.5 py-1 rounded-[6px] text-[12px] text-white/55 hover:text-white hover:bg-white/10 transition-all";

  return (
    <div className="relative">
      <div
        className="flex flex-wrap items-center gap-0.5 px-3 py-2"
        style={{ background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        {/* Headings */}
        <button type="button" className={BTN} title="Heading 2" onClick={() => linePrefix("## ")}>H2</button>
        <button type="button" className={BTN} title="Heading 3" onClick={() => linePrefix("### ")}>H3</button>
        <div className="w-px h-4 bg-white/10 mx-1" />
        {/* Inline */}
        <button type="button" className={`${BTN} font-bold`} title="Bold" onClick={() => wrap("**", "**", "bold text")}>B</button>
        <button type="button" className={`${BTN} italic`} title="Italic" onClick={() => wrap("*", "*", "italic text")}>I</button>
        <div className="w-px h-4 bg-white/10 mx-1" />
        {/* List / HR */}
        <button type="button" className={BTN} title="Bullet list" onClick={() => linePrefix("- ")}>• List</button>
        <button type="button" className={BTN} title="Horizontal rule" onClick={() => insert("\n\n---\n\n")}>―</button>
        <div className="w-px h-4 bg-white/10 mx-1" />
        {/* Link */}
        <button
          type="button"
          className={`${BTN} flex items-center gap-1.5`}
          title="Insert hyperlink"
          onClick={() => setLinkOpen((o) => !o)}
          style={linkOpen ? { background: "rgba(193,57,43,0.2)", color: "#e25f4d" } : {}}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
          </svg>
          Link
        </button>
        {/* Inline image */}
        <button
          type="button"
          className={`${BTN} flex items-center gap-1.5`}
          title="Insert image (URL)"
          onClick={() => insert("![Alt text](https://your-image-url.com)")}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
          Img
        </button>
      </div>

      {/* Link popover */}
      {linkOpen && (
        <div
          className="absolute top-11 left-0 z-30 rounded-[14px] p-5 shadow-2xl"
          style={{ background: "#1e1e1e", border: "1px solid rgba(255,255,255,0.12)", width: 340 }}
        >
          <p className="text-white text-[13px] font-semibold mb-3 flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e25f4d" strokeWidth="2" strokeLinecap="round">
              <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
            </svg>
            Insert Hyperlink
          </p>
          <div className="space-y-3 mb-4">
            <div>
              <label className="block text-white/45 text-[11px] uppercase tracking-wide mb-1.5">Display Text</label>
              <input
                type="text" value={linkText} onChange={(e) => setLinkText(e.target.value)}
                placeholder="e.g. Read more"
                className="w-full px-3 py-2.5 rounded-[8px] text-white text-[13px] placeholder-white/25 outline-none"
                style={IS} onFocus={onF} onBlur={onB}
              />
            </div>
            <div>
              <label className="block text-white/45 text-[11px] uppercase tracking-wide mb-1.5">URL *</label>
              <input
                type="text" value={linkUrl} onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://…"
                className="w-full px-3 py-2.5 rounded-[8px] text-white text-[13px] placeholder-white/25 outline-none"
                style={IS} onFocus={onF} onBlur={onB}
                onKeyDown={(e) => e.key === "Enter" && insertLink()}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="button" onClick={insertLink} disabled={!linkUrl}
              className="flex-1 py-2.5 rounded-[8px] text-white text-[13px] font-semibold transition-all hover:opacity-90 disabled:opacity-40"
              style={{ background: "linear-gradient(135deg, #e25f4d, #bb1d1d)" }}
            >Insert</button>
            <button
              type="button" onClick={() => { setLinkOpen(false); setLinkText(""); setLinkUrl(""); }}
              className="flex-1 py-2.5 rounded-[8px] text-white/50 text-[13px] transition-all hover:text-white"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}
            >Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Image Upload Field ───────────────────────────────────────────────────────
function ImageField({
  imageUrl, imageFile, onUrlChange, onFileChange,
}: {
  imageUrl: string;
  imageFile?: File | null;
  onUrlChange: (u: string) => void;
  onFileChange: (f: File | null) => void;
}) {
  const [mode, setMode] = useState<ImageMode>(imageFile ? "upload" : "upload");
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const preview = imageFile ? URL.createObjectURL(imageFile) : imageUrl || null;

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    onFileChange(file);
    onUrlChange("");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const remove = () => {
    onFileChange(null); onUrlChange("");
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div>
      {/* Header row */}
      <div className="flex items-center justify-between mb-3">
        <label className="text-white/60 text-[12px] font-semibold tracking-wide uppercase">Cover Image</label>
        <div className="flex gap-1 p-1 rounded-[8px]" style={{ background: "rgba(255,255,255,0.06)" }}>
          {(["upload", "url"] as ImageMode[]).map((m) => (
            <button key={m} type="button" onClick={() => setMode(m)}
              className="px-3 py-1 rounded-[6px] text-[12px] font-medium transition-all capitalize"
              style={mode === m
                ? { background: "rgba(193,57,43,0.7)", color: "#fff" }
                : { background: "transparent", color: "rgba(255,255,255,0.4)" }}
            >
              {m === "upload" ? "Upload File" : "Paste URL"}
            </button>
          ))}
        </div>
      </div>

      {/* Upload mode */}
      {mode === "upload" && (
        <>
          {!preview ? (
            <div
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              className="cursor-pointer rounded-[14px] flex flex-col items-center justify-center gap-3 py-12 transition-all"
              style={{
                border: dragging ? "2px dashed rgba(193,57,43,0.7)" : "2px dashed rgba(255,255,255,0.1)",
                background: dragging ? "rgba(193,57,43,0.06)" : "rgba(255,255,255,0.02)",
              }}
            >
              <div className="w-14 h-14 rounded-[14px] flex items-center justify-center" style={{ background: "rgba(193,57,43,0.12)" }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#e25f4d" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-white/65 text-[14px] font-medium">
                  Drag & drop, or{" "}
                  <span style={{ color: "#e25f4d" }} className="underline underline-offset-2">browse files</span>
                </p>
                <p className="text-white/30 text-[12px] mt-1">PNG, JPG, WebP, GIF — max 10 MB</p>
              </div>
            </div>
          ) : (
            <div className="relative rounded-[14px] overflow-hidden group" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <img src={preview} alt="Cover preview" className="w-full h-[220px] object-cover" />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button
                  type="button" onClick={() => fileRef.current?.click()}
                  className="px-4 py-2 rounded-[8px] text-white text-[12px] font-semibold backdrop-blur-sm"
                  style={{ background: "rgba(255,255,255,0.15)" }}
                >
                  Replace
                </button>
                <button
                  type="button" onClick={remove}
                  className="px-4 py-2 rounded-[8px] text-white text-[12px] font-semibold backdrop-blur-sm"
                  style={{ background: "rgba(193,57,43,0.6)" }}
                >
                  Remove
                </button>
              </div>
              {/* File info bar */}
              {imageFile && (
                <div className="absolute bottom-0 left-0 right-0 px-4 py-2.5 flex items-center gap-2" style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(6px)" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-white/70 text-[12px] truncate flex-1">{imageFile.name}</span>
                  <span className="text-white/35 text-[11px] flex-shrink-0">{(imageFile.size / 1024).toFixed(0)} KB</span>
                </div>
              )}
            </div>
          )}
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
        </>
      )}

      {/* URL mode */}
      {mode === "url" && (
        <div>
          <div className="relative">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
            </svg>
            <input
              type="text" value={imageUrl}
              onChange={(e) => { onUrlChange(e.target.value); onFileChange(null); }}
              placeholder="https://example.com/your-cover-image.jpg"
              className="w-full pl-10 pr-5 py-3.5 rounded-[12px] text-white text-[14px] placeholder-white/25 outline-none transition-all"
              style={IS} onFocus={onF} onBlur={onB}
            />
          </div>
          {imageUrl && (
            <div className="mt-3 relative rounded-[12px] overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <img
                src={imageUrl} alt="URL preview"
                className="w-full h-[200px] object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  (e.currentTarget.nextSibling as HTMLElement).style.display = "flex";
                }}
              />
              <div className="hidden w-full h-[60px] items-center justify-center text-[12px] text-white/30" style={{ background: "rgba(255,255,255,0.03)" }}>
                Could not load image — double-check the URL
              </div>
              <button
                type="button" onClick={() => onUrlChange("")}
                className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center text-white/70 hover:text-white transition-colors"
                style={{ background: "rgba(0,0,0,0.55)" }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AdminPortal() {
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("boomsa_admin_auth") !== "true") navigate("/admin/login");
  }, [navigate]);

  const [tab, setTab] = useState<Tab>("posts");
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [editPost, setEditPost] = useState<BlogPost | null>(null);
  const [form, setForm] = useState<FormState>({ ...EMPTY_FORM });
  const [previewTab, setPreviewTab] = useState<"write" | "preview">("write");
  const contentRef = useRef<HTMLTextAreaElement>(null);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API}?admin=1`);
      const data = await res.json();
      setPosts(data.posts ?? []);
    } catch { setError("Failed to load posts."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchPosts(); }, [fetchPosts]);

  const handleLogout = () => { localStorage.removeItem("boomsa_admin_auth"); navigate("/admin/login"); };

  const handleDelete = async (id: number) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    setPosts((p) => p.filter((x) => x.id !== id));
    setDeleteId(null);
  };

  const toggleStatus = async (post: BlogPost) => {
    const res = await fetch(`${API}/${post.id}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: post.status === "published" ? "draft" : "published" } as UpdateBlogPost),
    });
    const d = await res.json();
    if (d.post) setPosts((p) => p.map((x) => (x.id === post.id ? d.post : x)));
  };

  const toggleFeatured = async (post: BlogPost) => {
    const res = await fetch(`${API}/${post.id}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ featured: !post.featured } as UpdateBlogPost),
    });
    const d = await res.json();
    if (d.post) setPosts((p) => p.map((x) => (x.id === post.id ? d.post : x)));
  };

  const handleEdit = (post: BlogPost) => {
    setEditPost(post);
    setForm({ title: post.title, excerpt: post.excerpt, content: post.content, category: post.category, author: post.author, image: post.image, status: post.status, featured: post.featured, imageFile: null });
    setPreviewTab("write"); setSaved(false); setTab("edit");
  };

  const handleNewPost = () => {
    setEditPost(null); setForm({ ...EMPTY_FORM }); setPreviewTab("write"); setSaved(false); setTab("new");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true); setError("");
    try {
      let finalImage = form.image ?? "";
      if (form.imageFile) {
        finalImage = await new Promise<string>((resolve, reject) => {
          const r = new FileReader();
          r.onload = () => resolve(r.result as string);
          r.onerror = reject;
          r.readAsDataURL(form.imageFile!);
        });
      }
      const payload: UpdateBlogPost = { title: form.title, excerpt: form.excerpt, content: form.content, category: form.category, author: form.author, image: finalImage, status: form.status, featured: form.featured };

      if (tab === "edit" && editPost) {
        const res = await fetch(`${API}/${editPost.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        const d = await res.json();
        if (d.post) setPosts((p) => p.map((x) => (x.id === editPost.id ? d.post : x)));
      } else {
        const res = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        const d = await res.json();
        if (d.post) setPosts((p) => [d.post, ...p]);
      }
      setSaved(true);
      setTimeout(() => { setSaved(false); setTab("posts"); }, 1500);
    } catch { setError("Save failed. Please try again."); }
    finally { setSaving(false); }
  };

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase()) ||
    p.author.toLowerCase().includes(search.toLowerCase()),
  );
  const stats = { total: posts.length, published: posts.filter((p) => p.status === "published").length, drafts: posts.filter((p) => p.status === "draft").length, views: posts.reduce((a, b) => a + b.views, 0) };

  // ─── Case Studies State ───────────────────────────────────────────────────
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [csLoading, setCsLoading] = useState(false);
  const [csSaving, setCsSaving] = useState(false);
  const [csSaved, setCsSaved] = useState(false);
  const [csError, setCsError] = useState("");
  const [csSearch, setCsSearch] = useState("");
  const [csDeleteId, setCsDeleteId] = useState<number | null>(null);
  const [editCs, setEditCs] = useState<CaseStudy | null>(null);
  const [csForm, setCsForm] = useState<UpdateCaseStudy & { thumbnails: CaseStudyThumbnail[] }>({
    title: "", description: "", description2: "", heroImage: "", heroLabel: "", bottomImage: "", thumbnails: [], status: "draft",
  });

  const fetchCaseStudies = useCallback(async () => {
    setCsLoading(true);
    try {
      const res = await fetch(CS_API);
      const data = await res.json();
      setCaseStudies(data.caseStudies ?? []);
    } catch { setCsError("Failed to load case studies."); }
    finally { setCsLoading(false); }
  }, []);

  useEffect(() => {
    if (tab === "case-studies" && caseStudies.length === 0) fetchCaseStudies();
  }, [tab, fetchCaseStudies, caseStudies.length]);

  const handleCsDelete = async (id: number) => {
    await fetch(`${CS_API}/${id}`, { method: "DELETE" });
    setCaseStudies((s) => s.filter((x) => x.id !== id));
    setCsDeleteId(null);
  };

  const handleCsToggleStatus = async (cs: CaseStudy) => {
    const res = await fetch(`${CS_API}/${cs.id}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: cs.status === "published" ? "draft" : "published" } as UpdateCaseStudy),
    });
    const d = await res.json();
    if (d.caseStudy) setCaseStudies((s) => s.map((x) => (x.id === cs.id ? d.caseStudy : x)));
  };

  const handleCsEdit = (cs: CaseStudy) => {
    setEditCs(cs);
    setCsForm({ title: cs.title, description: cs.description, description2: cs.description2, heroImage: cs.heroImage, heroLabel: cs.heroLabel, bottomImage: cs.bottomImage, thumbnails: cs.thumbnails, status: cs.status });
    setCsSaved(false); setCsError(""); setTab("cs-edit");
  };

  const handleCsNew = () => {
    setEditCs(null);
    setCsForm({ title: "", description: "", description2: "", heroImage: "", heroLabel: "", bottomImage: "", thumbnails: [], status: "draft" });
    setCsSaved(false); setCsError(""); setTab("cs-new");
  };

  const addThumbnail = () => setCsForm((f) => ({ ...f, thumbnails: [...f.thumbnails, { image: "", label: "" }] }));
  const removeThumbnail = (i: number) => setCsForm((f) => ({ ...f, thumbnails: f.thumbnails.filter((_, idx) => idx !== i) }));
  const updateThumbnail = (i: number, key: "image" | "label", val: string) =>
    setCsForm((f) => ({ ...f, thumbnails: f.thumbnails.map((t, idx) => idx === i ? { ...t, [key]: val } : t) }));

  const handleCsSave = async (e: React.FormEvent) => {
    e.preventDefault(); setCsSaving(true); setCsError("");
    try {
      const payload: UpdateCaseStudy = {
        title: csForm.title, description: csForm.description, description2: csForm.description2,
        heroImage: csForm.heroImage, heroLabel: csForm.heroLabel || csForm.title,
        bottomImage: csForm.bottomImage, thumbnails: csForm.thumbnails, status: csForm.status,
      };
      if (tab === "cs-edit" && editCs) {
        const res = await fetch(`${CS_API}/${editCs.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        const d = await res.json();
        if (d.caseStudy) setCaseStudies((s) => s.map((x) => (x.id === editCs.id ? d.caseStudy : x)));
      } else {
        const res = await fetch(CS_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        const d = await res.json();
        if (d.caseStudy) setCaseStudies((s) => [...s, d.caseStudy]);
      }
      setCsSaved(true);
      setTimeout(() => { setCsSaved(false); setTab("case-studies"); }, 1500);
    } catch { setCsError("Save failed. Please try again."); }
    finally { setCsSaving(false); }
  };

  const csFiltered = caseStudies.filter((s) => s.title.toLowerCase().includes(csSearch.toLowerCase()));

  // ─────────────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#0e0e0e] flex">

      {/* Sidebar */}
      <aside className="w-[240px] flex-shrink-0 hidden md:flex flex-col" style={{ borderRight: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="p-6 pb-4">
          <img src="https://api.builder.io/api/v1/image/assets/TEMP/b36f664cfa1d5aa144a3e1dc8bcae0747e6fb294?width=242" alt="BOOMSA" className="h-[22px] w-auto mb-1" />
          <span className="text-white/30 text-[11px] tracking-wide">Admin Portal</span>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-1">
          {[
            { key: "posts", label: "Blog Posts", icon: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" },
            { key: "new", label: "New Post", icon: "M12 4v16m8-8H4" },
            { key: "case-studies", label: "Case Studies", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
            { key: "cs-new", label: "New Case Study", icon: "M12 4v16m8-8H4" },
          ].map((item) => (
            <button key={item.key} onClick={() => {
              if (item.key === "new") handleNewPost();
              else if (item.key === "cs-new") handleCsNew();
              else if (item.key === "case-studies") setTab("case-studies");
              else setTab("posts");
            }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-[14px] font-medium transition-all"
              style={(tab === item.key || (tab === "edit" && item.key === "posts") || (tab === "cs-edit" && item.key === "case-studies"))
                ? { background: "rgba(193,57,43,0.18)", color: "#e25f4d" }
                : { background: "transparent", color: "rgba(255,255,255,0.45)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={item.icon} /></svg>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 space-y-2">
          <Link to="/blog" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-[14px] text-white/40 hover:text-white/70 transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
            View Site
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-[14px] text-white/40 hover:text-white/70 transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        {/* Topbar */}
        <div className="sticky top-0 z-10 px-6 py-4 flex items-center justify-between" style={{ background: "rgba(14,14,14,0.95)", borderBottom: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(12px)" }}>
          <div className="flex items-center gap-3">
            {tab !== "posts" && tab !== "case-studies" && (
              <button onClick={() => setTab(tab.startsWith("cs") ? "case-studies" : "posts")} className="text-white/40 hover:text-white/70 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M5 12L12 19M5 12L12 5" /></svg>
              </button>
            )}
            <h1 className="text-white text-[18px] font-bold font-urbanist">
              {tab === "posts" ? "Blog Posts"
                : tab === "new" ? "New Post"
                : tab === "case-studies" ? "Case Studies"
                : tab === "cs-new" ? "New Case Study"
                : tab === "cs-edit" ? `Editing: ${(editCs?.title ?? "").slice(0, 38)}${(editCs?.title?.length ?? 0) > 38 ? "…" : ""}`
                : `Editing: ${(editPost?.title ?? "").slice(0, 38)}${(editPost?.title?.length ?? 0) > 38 ? "…" : ""}`}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {tab === "posts" && (
              <button onClick={handleNewPost} className="hidden md:flex items-center gap-2 px-4 py-2 rounded-[10px] text-white text-[13px] font-semibold transition-all hover:opacity-90" style={{ background: "linear-gradient(135deg, #e25f4d, #bb1d1d)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 4v16m8-8H4" /></svg>
                New Post
              </button>
            )}
            {tab === "case-studies" && (
              <button onClick={handleCsNew} className="hidden md:flex items-center gap-2 px-4 py-2 rounded-[10px] text-white text-[13px] font-semibold transition-all hover:opacity-90" style={{ background: "linear-gradient(135deg, #e25f4d, #bb1d1d)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 4v16m8-8H4" /></svg>
                New Case Study
              </button>
            )}
            <button onClick={handleLogout} className="md:hidden text-white/40 hover:text-white/70 text-[13px]">Logout</button>
          </div>
        </div>

        <div className="p-6 md:p-8">

          {/* Posts list */}
          {tab === "posts" && (
            <>
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { label: "Total Posts", value: stats.total, bg: "rgba(255,255,255,0.07)" },
                  { label: "Published", value: stats.published, bg: "rgba(34,197,94,0.12)" },
                  { label: "Drafts", value: stats.drafts, bg: "rgba(234,179,8,0.12)" },
                  { label: "Total Views", value: stats.views.toLocaleString(), bg: "rgba(193,57,43,0.12)" },
                ].map((s) => (
                  <div key={s.label} className="rounded-[16px] p-5" style={{ background: s.bg, border: "1px solid rgba(255,255,255,0.07)" }}>
                    <p className="text-white/40 text-[12px] mb-1">{s.label}</p>
                    <p className="text-white text-[28px] font-bold font-urbanist">{s.value}</p>
                  </div>
                ))}
              </div>

              {/* Search */}
              <div className="relative mb-6">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by title, category, or author…"
                  className="w-full pl-10 pr-5 py-3 rounded-[12px] text-white text-[14px] placeholder-white/25 outline-none"
                  style={IS} />
              </div>

              {loading ? (
                <div className="text-center py-16 text-white/30 text-[14px]">Loading posts…</div>
              ) : (
                <div className="rounded-[16px] overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[960px]">
                      <thead>
                        <tr style={{ background: "rgba(255,255,255,0.04)" }}>
                          {["Cover", "Title", "Category", "Author", "Date", "Status", "★", "Views", "Actions"].map((h) => (
                            <th key={h} className="text-left px-4 py-3.5 text-[11px] font-semibold tracking-wider text-white/40 uppercase whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.map((post, i) => (
                          <tr key={post.id} style={{ borderTop: i > 0 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                            <td className="px-4 py-3">
                              <div className="w-14 h-10 rounded-[6px] overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
                                <img src={post.image} alt="" className="w-full h-full object-cover" />
                              </div>
                            </td>
                            <td className="px-4 py-3 max-w-[200px]">
                              <p className="text-white text-[13px] font-medium line-clamp-1">{post.title}</p>
                              {post.excerpt && <p className="text-white/30 text-[11px] mt-0.5 line-clamp-1">{post.excerpt}</p>}
                            </td>
                            <td className="px-4 py-3 text-white/50 text-[12px] whitespace-nowrap">{post.category}</td>
                            <td className="px-4 py-3 text-white/50 text-[12px] whitespace-nowrap">{post.author}</td>
                            <td className="px-4 py-3 text-white/40 text-[12px] whitespace-nowrap">{post.date}</td>
                            <td className="px-4 py-3">
                              <button onClick={() => toggleStatus(post)} title="Click to toggle"
                                className="px-3 py-1 rounded-full text-[11px] font-semibold transition-all hover:opacity-80"
                                style={post.status === "published"
                                  ? { background: "rgba(34,197,94,0.15)", color: "#4ade80" }
                                  : { background: "rgba(234,179,8,0.15)", color: "#facc15" }}>
                                {post.status === "published" ? "Published" : "Draft"}
                              </button>
                            </td>
                            <td className="px-4 py-3">
                              <button onClick={() => toggleFeatured(post)} title="Toggle featured">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill={post.featured ? "#e25f4d" : "none"} stroke={post.featured ? "#e25f4d" : "rgba(255,255,255,0.25)"} strokeWidth="2" strokeLinecap="round">
                                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                </svg>
                              </button>
                            </td>
                            <td className="px-4 py-3 text-white/40 text-[12px]">{post.views.toLocaleString()}</td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <button onClick={() => handleEdit(post)} className="text-white/30 hover:text-blue-400 transition-colors" title="Edit">
                                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                                  </svg>
                                </button>
                                {post.status === "published" && (
                                  <Link to={`/blog/${post.id}`} target="_blank" className="text-white/30 hover:text-green-400 transition-colors" title="View live">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                                      <polyline points="15 3 21 3 21 9" />
                                      <line x1="10" y1="14" x2="21" y2="3" />
                                    </svg>
                                  </Link>
                                )}
                                <button onClick={() => setDeleteId(post.id)} className="text-white/30 hover:text-red-400 transition-colors" title="Delete">
                                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                    <polyline points="3 6 5 6 21 6" />
                                    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                                    <path d="M10 11v6M14 11v6M9 6V4h6v2" />
                                  </svg>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {filtered.length === 0 && <div className="text-center py-16 text-white/30 text-[14px]">No posts found.</div>}
                </div>
              )}
            </>
          )}

          {/* New / Edit form */}
          {(tab === "new" || tab === "edit") && (
            <form onSubmit={handleSave} className="max-w-[800px] space-y-7">

              {/* Title */}
              <div>
                <label className="block text-white/60 text-[12px] font-semibold tracking-wide uppercase mb-2">Post Title *</label>
                <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Enter post title…" required
                  className="w-full px-5 py-3.5 rounded-[12px] text-white text-[15px] placeholder-white/25 outline-none transition-all"
                  style={IS} onFocus={onF} onBlur={onB} />
              </div>

              {/* Category / Author */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-white/60 text-[12px] font-semibold tracking-wide uppercase mb-2">Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-5 py-3.5 rounded-[12px] text-white text-[14px] outline-none" style={IS} onFocus={onF} onBlur={onB}>
                    {CATEGORIES.map((c) => <option key={c} value={c} style={{ background: "#1a1a1a" }}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-white/60 text-[12px] font-semibold tracking-wide uppercase mb-2">Author</label>
                  <select value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })}
                    className="w-full px-5 py-3.5 rounded-[12px] text-white text-[14px] outline-none" style={IS} onFocus={onF} onBlur={onB}>
                    {AUTHORS.map((a) => <option key={a} value={a} style={{ background: "#1a1a1a" }}>{a}</option>)}
                  </select>
                </div>
              </div>

              {/* Cover Image */}
              <ImageField
                imageUrl={form.image ?? ""}
                imageFile={form.imageFile}
                onUrlChange={(url) => setForm({ ...form, image: url })}
                onFileChange={(file) => setForm({ ...form, imageFile: file })}
              />

              {/* Excerpt */}
              <div>
                <label className="block text-white/60 text-[12px] font-semibold tracking-wide uppercase mb-2">
                  Excerpt <span className="text-white/25 normal-case tracking-normal font-normal">(shown in blog listing)</span>
                </label>
                <textarea value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                  placeholder="A short description that appears on the blog listing page…"
                  rows={3} className="w-full px-5 py-3.5 rounded-[12px] text-white text-[14px] placeholder-white/25 outline-none transition-all resize-none"
                  style={IS} onFocus={onF} onBlur={onB} />
              </div>

              {/* Content editor */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-white/60 text-[12px] font-semibold tracking-wide uppercase">
                    Content
                    <span className="ml-2 text-white/25 normal-case tracking-normal font-normal">(Markdown with toolbar)</span>
                  </label>
                  <div className="flex gap-1 p-1 rounded-[8px]" style={{ background: "rgba(255,255,255,0.06)" }}>
                    {(["write", "preview"] as const).map((t) => (
                      <button key={t} type="button" onClick={() => setPreviewTab(t)}
                        className="px-3 py-1 rounded-[6px] text-[12px] font-medium capitalize transition-all"
                        style={previewTab === t
                          ? { background: "rgba(193,57,43,0.7)", color: "#fff" }
                          : { background: "transparent", color: "rgba(255,255,255,0.4)" }}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {previewTab === "write" ? (
                  <div className="rounded-[12px] overflow-visible" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
                    <RichToolbar taRef={contentRef} value={form.content ?? ""} onChange={(v) => setForm({ ...form, content: v })} />
                    <textarea ref={contentRef} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })}
                      placeholder={"## Introduction\n\nStart writing your post here…\n\n### Subheading\n\nUse the toolbar above to:\n- Insert **bold** and *italic* text\n- Add [hyperlinks](https://url.com)\n- Embed inline images\n- Create bullet lists"}
                      rows={22}
                      className="w-full px-5 py-4 text-white text-[13px] placeholder-white/20 outline-none resize-y font-mono leading-relaxed rounded-b-[12px]"
                      style={{ background: "rgba(255,255,255,0.025)", borderTop: "1px solid rgba(255,255,255,0.07)" }}
                    />
                  </div>
                ) : (
                  <div className="w-full px-6 py-5 rounded-[12px] min-h-[300px] text-[14px]"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
                    dangerouslySetInnerHTML={{ __html: form.content ? mdPreview(form.content) : '<p style="color:rgba(255,255,255,0.2)">Nothing to preview yet…</p>' }}
                  />
                )}
              </div>

              {/* Status + Featured */}
              <div className="flex flex-wrap gap-6">
                <div>
                  <label className="block text-white/60 text-[12px] font-semibold tracking-wide uppercase mb-2">Status</label>
                  <div className="flex gap-2">
                    {(["draft", "published"] as const).map((s) => (
                      <button key={s} type="button" onClick={() => setForm({ ...form, status: s })}
                        className="px-5 py-2.5 rounded-full text-[13px] font-semibold capitalize transition-all"
                        style={form.status === s
                          ? { background: "linear-gradient(135deg, #e25f4d, #bb1d1d)", color: "#fff" }
                          : { background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.45)", border: "1px solid rgba(255,255,255,0.1)" }}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-white/60 text-[12px] font-semibold tracking-wide uppercase mb-2">Featured</label>
                  <button type="button" onClick={() => setForm({ ...form, featured: !form.featured })}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold transition-all"
                    style={form.featured
                      ? { background: "rgba(193,57,43,0.2)", color: "#e25f4d", border: "1px solid rgba(193,57,43,0.4)" }
                      : { background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.45)", border: "1px solid rgba(255,255,255,0.1)" }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill={form.featured ? "#e25f4d" : "none"} stroke={form.featured ? "#e25f4d" : "currentColor"} strokeWidth="2" strokeLinecap="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    {form.featured ? "Featured" : "Mark as Featured"}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="px-4 py-3 rounded-[10px] text-[13px]" style={{ background: "rgba(193,57,43,0.15)", border: "1px solid rgba(193,57,43,0.3)", color: "#e25f4d" }}>
                  {error}
                </div>
              )}

              {/* Submit */}
              <div className="flex items-center gap-4 pt-2">
                <button type="submit" disabled={saving}
                  className="flex items-center gap-3 px-8 py-3.5 rounded-[12px] text-white text-[15px] font-semibold font-urbanist transition-all hover:opacity-90 disabled:opacity-60"
                  style={{ background: "linear-gradient(135deg, #e25f4d, #bb1d1d)" }}>
                  {saved ? (<><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>Saved!</>)
                    : saving ? "Saving…" : tab === "edit" ? "Update Post" : "Publish Post"}
                </button>
                <button type="button" onClick={() => setTab("posts")}
                  className="px-6 py-3.5 rounded-[12px] text-white/50 text-[14px] font-medium transition-all hover:text-white/80"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* ── Case Studies List ─────────────────────────────────────────── */}
          {tab === "case-studies" && (
            <>
              <div className="relative mb-6">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                <input type="text" value={csSearch} onChange={(e) => setCsSearch(e.target.value)} placeholder="Search case studies…"
                  className="w-full pl-10 pr-5 py-3 rounded-[12px] text-white text-[14px] placeholder-white/25 outline-none"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }} />
              </div>

              {csLoading ? (
                <div className="text-center py-16 text-white/30 text-[14px]">Loading…</div>
              ) : (
                <div className="rounded-[16px] overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px]">
                      <thead>
                        <tr style={{ background: "rgba(255,255,255,0.04)" }}>
                          {["#", "Title", "Hero Image", "Thumbnails", "Status", "Actions"].map((h) => (
                            <th key={h} className="text-left px-4 py-3.5 text-[11px] font-semibold tracking-wider text-white/40 uppercase whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {csFiltered.map((cs, i) => (
                          <tr key={cs.id} style={{ borderTop: i > 0 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                            <td className="px-4 py-3 text-white/40 text-[13px] font-mono">{cs.num}</td>
                            <td className="px-4 py-3 max-w-[220px]">
                              <p className="text-white text-[13px] font-medium line-clamp-2" style={{ whiteSpace: "pre-line" }}>{cs.title}</p>
                            </td>
                            <td className="px-4 py-3">
                              <div className="w-16 h-10 rounded-[6px] overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
                                <img src={cs.heroImage} alt="" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = "none"; }} />
                              </div>
                            </td>
                            <td className="px-4 py-3 text-white/40 text-[12px]">{cs.thumbnails.length} thumb{cs.thumbnails.length !== 1 ? "s" : ""}</td>
                            <td className="px-4 py-3">
                              <button onClick={() => handleCsToggleStatus(cs)} title="Click to toggle"
                                className="px-3 py-1 rounded-full text-[11px] font-semibold transition-all hover:opacity-80"
                                style={cs.status === "published"
                                  ? { background: "rgba(34,197,94,0.15)", color: "#4ade80" }
                                  : { background: "rgba(234,179,8,0.15)", color: "#facc15" }}>
                                {cs.status === "published" ? "Published" : "Draft"}
                              </button>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <button onClick={() => handleCsEdit(cs)} className="text-white/30 hover:text-blue-400 transition-colors" title="Edit">
                                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                                  </svg>
                                </button>
                                <button onClick={() => setCsDeleteId(cs.id)} className="text-white/30 hover:text-red-400 transition-colors" title="Delete">
                                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                    <polyline points="3 6 5 6 21 6" />
                                    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                                    <path d="M10 11v6M14 11v6M9 6V4h6v2" />
                                  </svg>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {csFiltered.length === 0 && <div className="text-center py-16 text-white/30 text-[14px]">No case studies found.</div>}
                </div>
              )}
            </>
          )}

          {/* ── Case Studies New / Edit Form ──────────────────────────────── */}
          {(tab === "cs-new" || tab === "cs-edit") && (
            <form onSubmit={handleCsSave} className="max-w-[800px] space-y-7">

              {/* Title */}
              <div>
                <label className="block text-white/60 text-[12px] font-semibold tracking-wide uppercase mb-2">Title *</label>
                <input type="text" value={csForm.title ?? ""} onChange={(e) => setCsForm({ ...csForm, title: e.target.value })}
                  placeholder="e.g. Finance and Banking" required
                  className="w-full px-5 py-3.5 rounded-[12px] text-white text-[15px] placeholder-white/25 outline-none transition-all"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                  onFocus={onF} onBlur={onB} />
                <p className="text-white/25 text-[11px] mt-1">Use \n for line breaks in the title (e.g. Finance and\nBanking)</p>
              </div>

              {/* Description 1 + 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-white/60 text-[12px] font-semibold tracking-wide uppercase mb-2">Description 1</label>
                  <textarea value={csForm.description ?? ""} onChange={(e) => setCsForm({ ...csForm, description: e.target.value })}
                    placeholder="First description paragraph…" rows={4}
                    className="w-full px-5 py-3.5 rounded-[12px] text-white text-[14px] placeholder-white/25 outline-none resize-none"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                    onFocus={onF} onBlur={onB} />
                </div>
                <div>
                  <label className="block text-white/60 text-[12px] font-semibold tracking-wide uppercase mb-2">Description 2</label>
                  <textarea value={csForm.description2 ?? ""} onChange={(e) => setCsForm({ ...csForm, description2: e.target.value })}
                    placeholder="Second description paragraph…" rows={4}
                    className="w-full px-5 py-3.5 rounded-[12px] text-white text-[14px] placeholder-white/25 outline-none resize-none"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                    onFocus={onF} onBlur={onB} />
                </div>
              </div>

              {/* Hero Image + Label */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-white/60 text-[12px] font-semibold tracking-wide uppercase mb-2">Hero Image URL</label>
                  <input type="text" value={csForm.heroImage ?? ""} onChange={(e) => setCsForm({ ...csForm, heroImage: e.target.value })}
                    placeholder="/1.png or https://…"
                    className="w-full px-5 py-3.5 rounded-[12px] text-white text-[14px] placeholder-white/25 outline-none"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                    onFocus={onF} onBlur={onB} />
                  {csForm.heroImage && (
                    <img src={csForm.heroImage} alt="" className="mt-2 w-full h-28 object-cover rounded-[10px]" style={{ border: "1px solid rgba(255,255,255,0.08)" }} onError={(e) => { e.currentTarget.style.display = "none"; }} />
                  )}
                </div>
                <div>
                  <label className="block text-white/60 text-[12px] font-semibold tracking-wide uppercase mb-2">Hero Label</label>
                  <input type="text" value={csForm.heroLabel ?? ""} onChange={(e) => setCsForm({ ...csForm, heroLabel: e.target.value })}
                    placeholder="Shown over hero image (defaults to title)"
                    className="w-full px-5 py-3.5 rounded-[12px] text-white text-[14px] placeholder-white/25 outline-none"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                    onFocus={onF} onBlur={onB} />
                </div>
              </div>

              {/* Bottom Image */}
              <div>
                <label className="block text-white/60 text-[12px] font-semibold tracking-wide uppercase mb-2">Bottom Image URL</label>
                <input type="text" value={csForm.bottomImage ?? ""} onChange={(e) => setCsForm({ ...csForm, bottomImage: e.target.value })}
                  placeholder="/1.png or https://…"
                  className="w-full px-5 py-3.5 rounded-[12px] text-white text-[14px] placeholder-white/25 outline-none"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                  onFocus={onF} onBlur={onB} />
                {csForm.bottomImage && (
                  <img src={csForm.bottomImage} alt="" className="mt-2 w-full h-28 object-cover rounded-[10px]" style={{ border: "1px solid rgba(255,255,255,0.08)" }} onError={(e) => { e.currentTarget.style.display = "none"; }} />
                )}
              </div>

              {/* Thumbnails */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-white/60 text-[12px] font-semibold tracking-wide uppercase">Thumbnails</label>
                  <button type="button" onClick={addThumbnail}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-[12px] font-medium text-white/60 hover:text-white transition-colors"
                    style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 4v16m8-8H4" /></svg>
                    Add Thumbnail
                  </button>
                </div>
                <div className="space-y-3">
                  {(csForm.thumbnails ?? []).map((thumb, i) => (
                    <div key={i} className="flex gap-3 items-start p-4 rounded-[12px]" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-white/35 text-[11px] uppercase tracking-wide mb-1">Image URL</label>
                          <input type="text" value={thumb.image} onChange={(e) => updateThumbnail(i, "image", e.target.value)}
                            placeholder="/1.png or https://…"
                            className="w-full px-3 py-2.5 rounded-[8px] text-white text-[13px] placeholder-white/25 outline-none"
                            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                            onFocus={onF} onBlur={onB} />
                        </div>
                        <div>
                          <label className="block text-white/35 text-[11px] uppercase tracking-wide mb-1">Label</label>
                          <input type="text" value={thumb.label} onChange={(e) => updateThumbnail(i, "label", e.target.value)}
                            placeholder="Finance and\nBanking"
                            className="w-full px-3 py-2.5 rounded-[8px] text-white text-[13px] placeholder-white/25 outline-none"
                            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                            onFocus={onF} onBlur={onB} />
                        </div>
                      </div>
                      {thumb.image && (
                        <img src={thumb.image} alt="" className="w-16 h-12 object-cover rounded-[6px] flex-shrink-0" style={{ border: "1px solid rgba(255,255,255,0.08)" }} onError={(e) => { e.currentTarget.style.display = "none"; }} />
                      )}
                      <button type="button" onClick={() => removeThumbnail(i)} className="text-white/25 hover:text-red-400 transition-colors flex-shrink-0 mt-1">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>
                  ))}
                  {(csForm.thumbnails ?? []).length === 0 && (
                    <p className="text-white/25 text-[13px] py-4 text-center">No thumbnails yet — click "Add Thumbnail" above.</p>
                  )}
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="block text-white/60 text-[12px] font-semibold tracking-wide uppercase mb-2">Status</label>
                <div className="flex gap-2">
                  {(["draft", "published"] as const).map((s) => (
                    <button key={s} type="button" onClick={() => setCsForm({ ...csForm, status: s })}
                      className="px-5 py-2.5 rounded-full text-[13px] font-semibold capitalize transition-all"
                      style={csForm.status === s
                        ? { background: "linear-gradient(135deg, #e25f4d, #bb1d1d)", color: "#fff" }
                        : { background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.45)", border: "1px solid rgba(255,255,255,0.1)" }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {csError && (
                <div className="px-4 py-3 rounded-[10px] text-[13px]" style={{ background: "rgba(193,57,43,0.15)", border: "1px solid rgba(193,57,43,0.3)", color: "#e25f4d" }}>
                  {csError}
                </div>
              )}

              <div className="flex items-center gap-4 pt-2">
                <button type="submit" disabled={csSaving}
                  className="flex items-center gap-3 px-8 py-3.5 rounded-[12px] text-white text-[15px] font-semibold font-urbanist transition-all hover:opacity-90 disabled:opacity-60"
                  style={{ background: "linear-gradient(135deg, #e25f4d, #bb1d1d)" }}>
                  {csSaved ? (<><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>Saved!</>)
                    : csSaving ? "Saving…" : tab === "cs-edit" ? "Update Case Study" : "Create Case Study"}
                </button>
                <button type="button" onClick={() => setTab("case-studies")}
                  className="px-6 py-3.5 rounded-[12px] text-white/50 text-[14px] font-medium transition-all hover:text-white/80"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  Cancel
                </button>
              </div>
            </form>
          )}

        </div>
      </main>

      {/* Case Studies Delete modal */}
      {csDeleteId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}>
          <div className="rounded-[20px] p-8 max-w-[380px] w-full mx-6" style={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.1)" }}>
            <h3 className="text-white text-[20px] font-bold font-urbanist mb-3">Delete case study?</h3>
            <p className="text-white/50 text-[14px] mb-7">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setCsDeleteId(null)} className="flex-1 py-3 rounded-[10px] text-white/60 text-[14px] font-medium transition-all hover:text-white" style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}>Cancel</button>
              <button onClick={() => handleCsDelete(csDeleteId)} className="flex-1 py-3 rounded-[10px] text-white text-[14px] font-semibold transition-all hover:opacity-90" style={{ background: "linear-gradient(135deg, #e25f4d, #bb1d1d)" }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete modal */}
      {deleteId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}>
          <div className="rounded-[20px] p-8 max-w-[380px] w-full mx-6" style={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.1)" }}>
            <h3 className="text-white text-[20px] font-bold font-urbanist mb-3">Delete post?</h3>
            <p className="text-white/50 text-[14px] mb-7">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 py-3 rounded-[10px] text-white/60 text-[14px] font-medium transition-all hover:text-white" style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}>Cancel</button>
              <button onClick={() => handleDelete(deleteId)} className="flex-1 py-3 rounded-[10px] text-white text-[14px] font-semibold transition-all hover:opacity-90" style={{ background: "linear-gradient(135deg, #e25f4d, #bb1d1d)" }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
