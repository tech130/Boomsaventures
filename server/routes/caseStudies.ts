import { Router } from "express";
import {
  CaseStudy,
  CreateCaseStudy,
  UpdateCaseStudy,
  CaseStudiesResponse,
  CaseStudyResponse,
  ApiError,
} from "@shared/api";

// ─── In-Memory Store ──────────────────────────────────────────────────────────
let studies: CaseStudy[] = [
  {
    id: 1,
    num: "01.",
    title: "Finance and\nBanking",
    description:
      "Build strong visual and verbal identities that represent your brand essence.",
    description2:
      "Build strong visual and verbal identities that represent your brand essence.",
    heroImage: "/1.png",
    heroLabel: "Finance and Banking",
    bottomImage: "/1.png",
    thumbnails: [
      { image: "/1.png", label: "Finance and\nBanking" },
      { image: "/1.png", label: "Finance and\nBanking" },
      { image: "/1.png", label: "Finance and\nBanking" },
    ],
    status: "published",
    createdAt: "2025-01-01T10:00:00Z",
    updatedAt: "2025-01-01T10:00:00Z",
  },
  {
    id: 2,
    num: "02.",
    title: "Finance and\nBanking",
    description:
      "Build strong visual and verbal identities that represent your brand essence.",
    description2:
      "Build strong visual and verbal identities that represent your brand essence.",
    heroImage: "/1.png",
    heroLabel: "Finance and Banking",
    bottomImage: "/1.png",
    thumbnails: [
      { image: "/1.png", label: "Finance and\nBanking" },
      { image: "/1.png", label: "Finance and\nBanking" },
    ],
    status: "published",
    createdAt: "2025-01-02T10:00:00Z",
    updatedAt: "2025-01-02T10:00:00Z",
  },
  {
    id: 3,
    num: "03.",
    title: "Finance and\nBanking",
    description:
      "Build strong visual and verbal identities that represent your brand essence.",
    description2:
      "Build strong visual and verbal identities that represent your brand essence.",
    heroImage: "/1.png",
    heroLabel: "Finance and Banking",
    bottomImage: "/1.png",
    thumbnails: [
      { image: "/1.png", label: "Finance and\nBanking" },
      { image: "/1.png", label: "Finance and\nBanking" },
    ],
    status: "published",
    createdAt: "2025-01-03T10:00:00Z",
    updatedAt: "2025-01-03T10:00:00Z",
  },
  {
    id: 4,
    num: "04.",
    title: "Finance and\nBanking",
    description:
      "Build strong visual and verbal identities that represent your brand essence.",
    description2:
      "Build strong visual and verbal identities that represent your brand essence.",
    heroImage: "/1.png",
    heroLabel: "Finance and Banking",
    bottomImage: "/1.png",
    thumbnails: [
      { image: "/1.png", label: "Finance and\nBanking" },
      { image: "/1.png", label: "Finance and\nBanking" },
    ],
    status: "published",
    createdAt: "2025-01-04T10:00:00Z",
    updatedAt: "2025-01-04T10:00:00Z",
  },
];

let nextId = 5;

function reNumber() {
  studies.forEach((s, i) => {
    s.num = String(i + 1).padStart(2, "0") + ".";
  });
}

// ─── Router ───────────────────────────────────────────────────────────────────
export const caseStudiesRouter = Router();

// GET /api/case-studies
caseStudiesRouter.get("/", (req, res) => {
  let result = [...studies];
  const { status } = req.query as Record<string, string>;
  if (status === "published") result = result.filter((s) => s.status === "published");
  if (status === "draft") result = result.filter((s) => s.status === "draft");
  result.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  const response: CaseStudiesResponse = { caseStudies: result, total: result.length };
  res.status(200).json(response);
});

// GET /api/case-studies/:id
caseStudiesRouter.get("/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const study = studies.find((s) => s.id === id);
  if (!study) {
    const err: ApiError = { error: "Case study not found", code: 404 };
    return res.status(404).json(err);
  }
  res.status(200).json({ caseStudy: study } as CaseStudyResponse);
});

// POST /api/case-studies
caseStudiesRouter.post("/", (req, res) => {
  const body = req.body as CreateCaseStudy;
  if (!body.title?.trim()) {
    const err: ApiError = { error: "Title is required", code: 400 };
    return res.status(400).json(err);
  }
  const now = new Date().toISOString();
  const newStudy: CaseStudy = {
    id: nextId++,
    num: String(studies.length + 1).padStart(2, "0") + ".",
    title: body.title.trim(),
    description: body.description?.trim() ?? "",
    description2: body.description2?.trim() ?? "",
    heroImage: body.heroImage?.trim() ?? "/1.png",
    heroLabel: body.heroLabel?.trim() ?? body.title.trim(),
    bottomImage: body.bottomImage?.trim() ?? "/1.png",
    thumbnails: body.thumbnails ?? [],
    status: body.status ?? "draft",
    createdAt: now,
    updatedAt: now,
  };
  studies.push(newStudy);
  reNumber();
  res.status(201).json({ caseStudy: newStudy } as CaseStudyResponse);
});

// PATCH /api/case-studies/:id
caseStudiesRouter.patch("/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const idx = studies.findIndex((s) => s.id === id);
  if (idx === -1) {
    const err: ApiError = { error: "Case study not found", code: 404 };
    return res.status(404).json(err);
  }
  const body = req.body as UpdateCaseStudy;
  const existing = studies[idx];
  const now = new Date().toISOString();
  const updated: CaseStudy = {
    ...existing,
    ...(body.title !== undefined && { title: body.title.trim(), heroLabel: body.heroLabel?.trim() ?? body.title.trim() }),
    ...(body.heroLabel !== undefined && { heroLabel: body.heroLabel.trim() }),
    ...(body.description !== undefined && { description: body.description.trim() }),
    ...(body.description2 !== undefined && { description2: body.description2.trim() }),
    ...(body.heroImage !== undefined && { heroImage: body.heroImage.trim() }),
    ...(body.bottomImage !== undefined && { bottomImage: body.bottomImage.trim() }),
    ...(body.thumbnails !== undefined && { thumbnails: body.thumbnails }),
    ...(body.status !== undefined && { status: body.status }),
    updatedAt: now,
  };
  studies[idx] = updated;
  res.status(200).json({ caseStudy: updated } as CaseStudyResponse);
});

// DELETE /api/case-studies/:id
caseStudiesRouter.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const idx = studies.findIndex((s) => s.id === id);
  if (idx === -1) {
    const err: ApiError = { error: "Case study not found", code: 404 };
    return res.status(404).json(err);
  }
  studies.splice(idx, 1);
  reNumber();
  res.status(200).json({ success: true });
});
