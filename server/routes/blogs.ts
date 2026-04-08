import { RequestHandler, Router } from "express";
import {
  BlogPost,
  CreateBlogPost,
  UpdateBlogPost,
  BlogsResponse,
  BlogResponse,
  ApiError,
} from "@shared/api";

// ─── In-Memory Store ────────────────────────────────────────────────────────
let posts: BlogPost[] = [
  {
    id: 1,
    title: "How Influencer Marketing is Reshaping Brand Identity in 2025",
    excerpt:
      "The landscape of brand identity has shifted dramatically. We explore how authentic creator partnerships are driving 3x more conversions than traditional ads.",
    content: `## The Shift in Brand Identity\n\nInfluencer marketing is no longer a nice-to-have — it's a core pillar of modern brand strategy. In 2025, brands that lean into authentic creator partnerships are seeing measurable lifts in trust, reach, and conversion.\n\n## Why Authenticity Wins\n\nAudiences have become allergic to polished, scripted content. The brands winning today are the ones empowering creators to tell their story — not the brand's story.\n\n## Key Metrics to Track\n\n- **Earned Media Value (EMV)**: The PR equivalent of creator content\n- **Engagement Rate**: More meaningful than raw follower count\n- **Conversion Attribution**: UTM links and discount codes tied to creators\n\n## Conclusion\n\nThe future of brand identity is co-created. Partner with creators who genuinely believe in what you build.`,
    category: "Influencer Marketing",
    author: "Arjun Mehta",
    authorInitial: "A",
    date: "Mar 28, 2025",
    readTime: "6 min read",
    image: "https://placehold.co/800x500/1a1a1a/c1392b?text=Influencer+Marketing",
    status: "published",
    views: 1240,
    featured: true,
    createdAt: "2025-03-28T10:00:00Z",
    updatedAt: "2025-03-28T10:00:00Z",
  },
  {
    id: 2,
    title: "The Art of Data-Driven Campaigns: Metrics That Actually Matter",
    excerpt:
      "Vanity metrics are dead. Here's how we helped a D2C brand cut ad spend by 40% while doubling ROI through precision targeting.",
    content: `## Beyond Vanity Metrics\n\nLikes, followers, impressions — these numbers feel good but rarely tell you if your campaign is actually working. The brands that win are obsessed with one thing: revenue impact.\n\n## The Metrics That Move the Needle\n\n### Customer Acquisition Cost (CAC)\nKnow exactly what it costs to acquire each new customer. Then work to reduce it every quarter.\n\n### Return on Ad Spend (ROAS)\nFor every rupee spent, how much came back? A ROAS above 3x is where the math starts working for most D2C brands.\n\n### Lifetime Value (LTV)\nThe brands that scale are the ones who understand that CAC is justified by LTV. Invest in retention.\n\n## The 40% Cut That Doubled ROI\n\nWe audited a client's campaigns and found 60% of budget was going to audiences with zero purchase intent. By tightening targeting and killing underperforming ad sets, we cut spend and doubled the signal.\n\n## Takeaway\n\nData isn't about more numbers — it's about the right numbers, acted on fast.`,
    category: "Performance",
    author: "Priya Sharma",
    authorInitial: "P",
    date: "Mar 22, 2025",
    readTime: "4 min read",
    image: "https://placehold.co/800x500/111111/c1392b?text=Data+Driven",
    status: "published",
    views: 876,
    featured: false,
    createdAt: "2025-03-22T10:00:00Z",
    updatedAt: "2025-03-22T10:00:00Z",
  },
  {
    id: 3,
    title: "Creative Direction: Building Visual Languages That Stick",
    excerpt:
      "A brand's visual language is its fingerprint. Learn how BOOMSA's design team crafts identities that stand out in saturated feeds.",
    content: `## What Is a Visual Language?\n\nA visual language is the complete system of how your brand looks — colors, typography, photography style, illustration, motion, and composition. When done right, people recognize you before they read your name.\n\n## The Elements\n\n### Color\nColor triggers emotion before logic. Pick a palette that reflects your brand's personality, not just what's trending.\n\n### Typography\nYour typeface is your voice in visual form. A well-chosen font communicates authority, warmth, or energy without a single word.\n\n### Composition\nHow elements are arranged on screen — the white space, the grid, the hierarchy — tells people what matters.\n\n## How BOOMSA Approaches This\n\nWe start with brand archetypes. Who is this brand? The Hero? The Sage? The Rebel? That determines the emotional register the visual system should evoke.\n\nThen we build a design system — not just a style guide — with components that can flex across every touchpoint.\n\n## The Test\n\nCover the logo. Can you still tell it's the brand? If yes, you've built a visual language that sticks.`,
    category: "Creative & Design",
    author: "Leila Nasser",
    authorInitial: "L",
    date: "Mar 18, 2025",
    readTime: "5 min read",
    image: "https://placehold.co/800x500/1a1a1a/c1392b?text=Creative+Design",
    status: "published",
    views: 654,
    featured: false,
    createdAt: "2025-03-18T10:00:00Z",
    updatedAt: "2025-03-18T10:00:00Z",
  },
  {
    id: 4,
    title: "SEO in the Age of AI: What's Changed and What Hasn't",
    excerpt:
      "Search is evolving faster than ever. We break down the strategies that are working right now for our clients across e-commerce and SaaS.",
    content: `## The Landscape Has Shifted\n\nWith AI-generated overviews now appearing at the top of search results, organic click-through rates have dropped for many informational queries. But SEO is far from dead — it's evolving.\n\n## What's Changed\n\n- **AI Overviews**: Google is answering questions directly. Optimize for being cited, not just ranked.\n- **E-E-A-T**: Experience, Expertise, Authoritativeness, Trustworthiness. Human-authored, first-person expertise content wins.\n- **Search Intent**: The algorithm is better than ever at detecting mismatched intent. Write for people, not bots.\n\n## What Hasn't Changed\n\n- **Backlinks still matter** — quality over quantity, always\n- **Page speed** — Core Web Vitals remain a ranking factor\n- **Content depth** — Comprehensive, genuinely useful content outranks thin pages\n\n## The Strategy for 2025\n\nBuild topical authority. Own a subject area completely. Interlink deeply. And focus on queries where AI can't replace a real answer — "best X for my situation" queries still drive clicks.\n\n## Conclusion\n\nSEO isn't dying. The tactics are evolving. Adapt or get left behind.`,
    category: "SEO",
    author: "Arjun Mehta",
    authorInitial: "A",
    date: "Mar 12, 2025",
    readTime: "7 min read",
    image: "https://placehold.co/800x500/111111/c1392b?text=SEO+AI",
    status: "draft",
    views: 0,
    featured: false,
    createdAt: "2025-03-12T10:00:00Z",
    updatedAt: "2025-03-12T10:00:00Z",
  },
  {
    id: 5,
    title: "Social Media Algorithms: How to Work With Them, Not Against",
    excerpt:
      "Platform algorithms reward consistency and authenticity. Here's our playbook for organic growth across Instagram, TikTok, and LinkedIn.",
    content: `## Understanding the Algorithm\n\nEvery platform's algorithm has one goal: keep users engaged. If your content achieves that, you'll be rewarded. If it doesn't, you'll be buried — regardless of how many followers you have.\n\n## Instagram in 2025\n\nReels remain king. But the algorithm has shifted toward **saves and shares** over likes and comments. Create content people want to return to.\n\n## TikTok\n\nTikTok's For You Page is the most powerful discovery engine in social media. The keys:\n- Hook within the first 2 seconds\n- Post consistently (3-5x per week minimum)\n- Engage with comments in the first hour\n\n## LinkedIn\n\nLinkedIn rewards thoughtful, professional content. Carousels and text-only posts outperform links. First-person stories consistently go viral.\n\n## The Universal Playbook\n\n1. **Consistency beats frequency** — better to post 3x/week every week than 7x one week and nothing the next\n2. **Engage first** — spend 15 minutes engaging with others before you post\n3. **Study your analytics** — every platform tells you what's working, listen to it\n\n## Conclusion\n\nAlgorithms aren't the enemy. They're a feedback loop. Use them.`,
    category: "SMM",
    author: "Priya Sharma",
    authorInitial: "P",
    date: "Mar 7, 2025",
    readTime: "5 min read",
    image: "https://placehold.co/800x500/1a1a1a/c1392b?text=Social+Media",
    status: "published",
    views: 432,
    featured: false,
    createdAt: "2025-03-07T10:00:00Z",
    updatedAt: "2025-03-07T10:00:00Z",
  },
  {
    id: 6,
    title: "Website Performance: Why Your Load Time is Costing You Customers",
    excerpt:
      "A 1-second delay in page load time equals a 7% loss in conversions. We dive into the technical wins that make the biggest business impact.",
    content: `## The Business Case for Speed\n\nEvery 100ms of latency costs Amazon 1% in sales. For smaller brands, the impact is often even greater — users are less forgiving and competition is one click away.\n\n## Core Web Vitals — The Three Numbers That Matter\n\n### Largest Contentful Paint (LCP)\nHow long until the main content is visible? Target: under 2.5 seconds.\n\n### Interaction to Next Paint (INP)\nHow quickly does the page respond to user interactions? Target: under 200ms.\n\n### Cumulative Layout Shift (CLS)\nDoes your page jump around as it loads? Target: under 0.1.\n\n## Quick Wins\n\n- **Image optimization**: WebP format, lazy loading, proper sizing\n- **Eliminate render-blocking resources**: Defer non-critical JS and CSS\n- **Use a CDN**: Serve assets from the edge, close to users\n- **Cache aggressively**: Browser caching, server caching, CDN caching\n\n## The Audit Process\n\nStart with Lighthouse in Chrome DevTools. It gives you a score and specific actionable fixes. Prioritize by impact — fix LCP first, then CLS, then INP.\n\n## Conclusion\n\nSpeed is a feature. Invest in it like one.`,
    category: "Web Dev",
    author: "Leila Nasser",
    authorInitial: "L",
    date: "Feb 28, 2025",
    readTime: "6 min read",
    image: "https://placehold.co/800x500/111111/c1392b?text=Web+Performance",
    status: "draft",
    views: 0,
    featured: false,
    createdAt: "2025-02-28T10:00:00Z",
    updatedAt: "2025-02-28T10:00:00Z",
  },
];

let nextId = 7;

// ─── Helpers ─────────────────────────────────────────────────────────────────
function calcReadTime(content: string): string {
  const words = content.trim().split(/\s+/).length;
  const mins = Math.max(1, Math.round(words / 200));
  return `${mins} min read`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// ─── Router ──────────────────────────────────────────────────────────────────
export const blogsRouter = Router();

// GET /api/blogs — list (optionally filter by status/category)
blogsRouter.get("/", (req, res) => {
  let result = [...posts];

  const { status, category } = req.query as Record<string, string>;
  if (status === "published") result = result.filter((p) => p.status === "published");
  if (status === "draft") result = result.filter((p) => p.status === "draft");
  if (category && category !== "All") result = result.filter((p) => p.category === category);

  // Sort newest first
  result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const response: BlogsResponse = { posts: result, total: result.length };
  res.status(200).json(response);
});

// GET /api/blogs/:id — single post
blogsRouter.get("/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const post = posts.find((p) => p.id === id);
  if (!post) {
    const err: ApiError = { error: "Post not found", code: 404 };
    return res.status(404).json(err);
  }
  // Increment views on public fetch (skip for admin by passing ?admin=1)
  if (!req.query.admin) {
    post.views += 1;
  }
  res.status(200).json({ post } as BlogResponse);
});

// POST /api/blogs — create
blogsRouter.post("/", (req, res) => {
  const body = req.body as CreateBlogPost;

  if (!body.title?.trim()) {
    const err: ApiError = { error: "Title is required", code: 400 };
    return res.status(400).json(err);
  }

  const now = new Date().toISOString();
  const newPost: BlogPost = {
    id: nextId++,
    title: body.title.trim(),
    excerpt: body.excerpt?.trim() ?? "",
    content: body.content?.trim() ?? "",
    category: body.category ?? "General",
    author: body.author ?? "BOOMSA Team",
    authorInitial: (body.author ?? "B")[0].toUpperCase(),
    date: formatDate(now),
    readTime: calcReadTime(body.content ?? ""),
    image:
      body.image?.trim() ||
      `https://placehold.co/800x500/1a1a1a/c1392b?text=${encodeURIComponent(body.category ?? "Blog")}`,
    status: body.status ?? "draft",
    views: 0,
    featured: body.featured ?? false,
    createdAt: now,
    updatedAt: now,
  };

  posts.unshift(newPost);
  res.status(201).json({ post: newPost } as BlogResponse);
});

// PATCH /api/blogs/:id — partial update (edit or toggle status)
blogsRouter.patch("/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const idx = posts.findIndex((p) => p.id === id);
  if (idx === -1) {
    const err: ApiError = { error: "Post not found", code: 404 };
    return res.status(404).json(err);
  }

  const body = req.body as UpdateBlogPost;
  const existing = posts[idx];
  const now = new Date().toISOString();

  const updated: BlogPost = {
    ...existing,
    ...(body.title !== undefined && { title: body.title.trim() }),
    ...(body.excerpt !== undefined && { excerpt: body.excerpt.trim() }),
    ...(body.content !== undefined && {
      content: body.content.trim(),
      readTime: calcReadTime(body.content),
    }),
    ...(body.category !== undefined && { category: body.category }),
    ...(body.author !== undefined && {
      author: body.author,
      authorInitial: body.author[0].toUpperCase(),
    }),
    ...(body.image !== undefined && { image: body.image.trim() }),
    ...(body.status !== undefined && { status: body.status }),
    ...(body.featured !== undefined && { featured: body.featured }),
    updatedAt: now,
  };

  posts[idx] = updated;
  res.status(200).json({ post: updated } as BlogResponse);
});

// DELETE /api/blogs/:id
blogsRouter.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const idx = posts.findIndex((p) => p.id === id);
  if (idx === -1) {
    const err: ApiError = { error: "Post not found", code: 404 };
    return res.status(404).json(err);
  }
  posts.splice(idx, 1);
  res.status(200).json({ success: true });
});
