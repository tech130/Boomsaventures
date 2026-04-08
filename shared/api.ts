/**
 * Shared code between client and server
 * Types and utilities shared across the full stack
 */

// ─── Existing ────────────────────────────────────────────────────────────────
export interface DemoResponse {
  message: string;
}

// ─── Blog Types ──────────────────────────────────────────────────────────────
export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string; // Markdown
  category: string;
  author: string;
  authorInitial: string;
  date: string; // Human-readable e.g. "Mar 28, 2025"
  readTime: string; // e.g. "6 min read"
  image: string; // URL
  status: "published" | "draft";
  views: number;
  featured: boolean;
  createdAt: string; // ISO
  updatedAt: string; // ISO
}

export interface CreateBlogPost {
  title: string;
  excerpt?: string;
  content?: string;
  category?: string;
  author?: string;
  image?: string;
  status?: "published" | "draft";
  featured?: boolean;
}

export interface UpdateBlogPost {
  title?: string;
  excerpt?: string;
  content?: string;
  category?: string;
  author?: string;
  image?: string;
  status?: "published" | "draft";
  featured?: boolean;
}

export interface BlogsResponse {
  posts: BlogPost[];
  total: number;
}

export interface BlogResponse {
  post: BlogPost;
}

export interface ApiError {
  error: string;
  code: number;
}

// ─── Case Study Types ─────────────────────────────────────────────────────────
export interface CaseStudyThumbnail {
  image: string;
  label: string;
}

export interface CaseStudy {
  id: number;
  num: string;       // e.g. "01."
  title: string;     // may contain \n for line breaks
  description: string;
  description2: string;
  heroImage: string;
  heroLabel: string;
  bottomImage: string;
  thumbnails: CaseStudyThumbnail[];
  status: "published" | "draft";
  createdAt: string;
  updatedAt: string;
}

export interface CreateCaseStudy {
  title: string;
  description?: string;
  description2?: string;
  heroImage?: string;
  heroLabel?: string;
  bottomImage?: string;
  thumbnails?: CaseStudyThumbnail[];
  status?: "published" | "draft";
}

export interface UpdateCaseStudy {
  title?: string;
  description?: string;
  description2?: string;
  heroImage?: string;
  heroLabel?: string;
  bottomImage?: string;
  thumbnails?: CaseStudyThumbnail[];
  status?: "published" | "draft";
}

export interface CaseStudiesResponse {
  caseStudies: CaseStudy[];
  total: number;
}

export interface CaseStudyResponse {
  caseStudy: CaseStudy;
}

// ─── Auth Types ───────────────────────────────────────────────────────────────
export interface LoginRequest {
  id: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  token?: string;
}
