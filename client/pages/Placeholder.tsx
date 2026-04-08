import { useLocation } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Link } from "react-router-dom";

export default function PlaceholderPage() {
  const location = useLocation();
  const pageName = location.pathname
    .split("/")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).replace("-", " "))
    .join(" ");

  return (
    <div className="min-h-screen w-full bg-[#131313]">
      <Navbar />
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center px-6">
          <h1 className="text-5xl font-questrial text-white mb-4">
            {pageName}
          </h1>
          <p className="text-lg text-white/70 max-w-md mx-auto mb-8">
            This page is under construction. Continue prompting to build out this content.
          </p>
          <Link
            to="/"
            className="inline-block px-8 py-3 bg-white text-[#131313] rounded-full font-urbanist font-semibold hover:bg-white/90 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
