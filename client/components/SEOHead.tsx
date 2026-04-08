import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
  keywords?: string;
  jsonLd?: object;
}

export function SEOHead({ title, description, canonical, ogImage = "https://boomsaventures.com/blogo.svg", keywords, jsonLd }: SEOHeadProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (sel: string, attr: string, val: string) => {
      let el = document.querySelector<HTMLMetaElement>(sel);
      if (!el) { el = document.createElement("meta"); document.head.appendChild(el); }
      el.setAttribute(attr, val);
    };
    const setLink = (rel: string, href: string) => {
      let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
      if (!el) { el = document.createElement("link"); el.rel = rel; document.head.appendChild(el); }
      el.href = href;
    };

    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[name="robots"]', "content", "index, follow");
    if (keywords) setMeta('meta[name="keywords"]', "content", keywords);
    setLink("canonical", canonical);

    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", canonical);
    setMeta('meta[property="og:image"]', "content", ogImage);
    setMeta('meta[property="og:type"]', "content", "website");

    setMeta('meta[name="twitter:card"]', "content", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    setMeta('meta[name="twitter:image"]', "content", ogImage);

    // JSON-LD per page
    const LDID = "seo-jsonld-page";
    let ld = document.getElementById(LDID) as HTMLScriptElement | null;
    if (!ld) { ld = document.createElement("script"); ld.id = LDID; ld.type = "application/ld+json"; document.head.appendChild(ld); }
    ld.textContent = jsonLd ? JSON.stringify(jsonLd) : "";

    // Track SPA navigation in GA4
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("config", "G-XXXXXXXXXX", { page_path: window.location.pathname });
    }
    // Track SPA navigation in Hotjar
    if (typeof window !== "undefined" && (window as any).hj) {
      (window as any).hj("stateChange", window.location.pathname);
    }
  }, [title, description, canonical, ogImage, keywords, jsonLd]);

  return null;
}
