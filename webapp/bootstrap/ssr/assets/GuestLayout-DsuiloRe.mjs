import { jsxs, jsx } from "react/jsx-runtime";
import { A as ApplicationLogo } from "./ApplicationLogo-CQvrqD8g.mjs";
import { Link } from "@inertiajs/react";
import { S as SeoHead } from "./SeoHead-Db0AKnQ7.mjs";
function Guest({ children }) {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen flex flex-col sm:justify-center items-center pt-6 sm:pt-0 bg-[#0E1116] text-[#E5E7EB] relative overflow-hidden font-sans", children: [
    /* @__PURE__ */ jsx(SeoHead, { robots: "noindex,nofollow" }),
    /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute z-0 -top-40 right-0 h-[420px] w-[420px] rounded-full bg-[#1F3A5F]/30 blur-[120px]" }),
    /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute z-0 -bottom-48 left-10 h-[420px] w-[420px] rounded-full bg-[#9E2A2B]/20 blur-[140px]" }),
    /* @__PURE__ */ jsx("div", { className: "z-10 relative flex flex-col items-center", children: /* @__PURE__ */ jsxs(Link, { href: "/", className: "flex flex-col items-center gap-3 group", children: [
      /* @__PURE__ */ jsx("div", { className: "flex h-20 w-20 items-center justify-center p-1 bg-[#131823] border border-[#1C2333] rounded-2xl shadow-lg transition duration-300 group-hover:scale-105", children: /* @__PURE__ */ jsx(ApplicationLogo, { className: "h-16 w-16" }) }),
      /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsx("h1", { className: "font-serif text-3xl text-white tracking-tight", children: "Linea di gioco" }),
        /* @__PURE__ */ jsx("p", { className: "text-xs uppercase tracking-[0.25em] text-indigo-400 font-mono mt-1", children: "Control Center" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "w-full sm:max-w-md mt-8 px-8 py-8 bg-[#131823]/90 border border-[#1C2333] shadow-[0_30px_60px_rgba(0,0,0,0.5)] overflow-hidden sm:rounded-2xl backdrop-blur-xl z-10 relative", children })
  ] });
}
export {
  Guest as G
};
