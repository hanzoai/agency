
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-white p-4">
      <div className="text-center max-w-md rounded-2xl border border-white/10 bg-[#0f0f0f] p-10">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-white/[0.05] border border-white/15 rounded-xl mb-6 font-mono text-lg font-bold text-white">
          404
        </div>
        <h1 className="text-3xl font-bold mb-3 chrome-text">Page Not Found</h1>
        <p className="text-sm text-neutral-400 mb-8 leading-relaxed">
          We couldn&apos;t find the page you were looking for. It may have moved or the URL may be mistyped.
        </p>
        <a href="/" className="btn-primary inline-flex items-center">
          <ArrowLeft size={16} />
          <span>Return to Home</span>
        </a>
      </div>
    </div>
  );
};

export default NotFound;
