import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const fallbackRoutes = [
  [/^\/admin$/, "/dashboard"],
  [/^\/admin(?:\/|$)/, "/admin"],
  [/^\/matrimony\/manage$/, "/matrimony"],
  [/^\/(?:dashboard|members|family-tree|digital-id|matrimony|businesses|jobs|welfare|spiritual|nearby)$/, "/dashboard"],
  [/^\/(?:login|register|profile-setup)$/, "/"],
];

export function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [location.key]);

  return null;
}

export function BackButton({
  className = "",
  dark = false,
  sticky = false,
  compact = false,
}) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleBack = () => {
    const historyIndex = window.history.state?.idx;

    if (Number.isInteger(historyIndex) && historyIndex > 0) {
      navigate(-1);
      return;
    }

    const fallbackRoute =
      fallbackRoutes.find(([pattern]) => pattern.test(location.pathname))?.[1] ??
      (location.pathname === "/" ? "/dashboard" : "/");
    navigate(fallbackRoute);
  };

  return (
    <div
      className={`${
        compact
          ? "mx-0 w-auto max-w-none px-0 pt-0"
          : "mx-auto w-full max-w-7xl px-5 pt-5 sm:px-8 lg:px-10"
      } ${
        sticky
          ? `sticky top-0 z-40 py-2 backdrop-blur ${
              dark ? "bg-indigo-950/95" : "bg-white/95"
            }`
          : ""
      } ${className}`}
    >
      <button
        type="button"
        onClick={handleBack}
        aria-label="Go back"
        title="Go back"
        className={`inline-flex items-center gap-2 border text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
          compact
            ? "min-h-9 rounded-lg px-3 py-1.5"
            : "min-h-10 rounded-xl px-4 py-2 shadow-md"
        } ${
          dark
            ? "border-white/15 bg-white/[0.06] text-slate-100 hover:bg-white/10"
            : "border-slate-300 bg-white text-slate-800 shadow-md hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
        }`}
      >
        <ArrowLeft size={17} aria-hidden="true" />
      </button>
    </div>
  );
}
