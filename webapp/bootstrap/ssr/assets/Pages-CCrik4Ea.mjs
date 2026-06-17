import { jsxs, jsx } from "react/jsx-runtime";
import { A as Authenticated } from "./AuthenticatedLayout-DLtSQ05l.mjs";
import { Head } from "@inertiajs/react";
import { C as Card, c as CardHeader, d as CardTitle, b as CardDescription, a as CardContent } from "./card-CC0R9nk3.mjs";
import { FileText } from "lucide-react";
import "react";
import "./ApplicationLogo-CQvrqD8g.mjs";
import "./SeoHead-Db0AKnQ7.mjs";
import "@headlessui/react";
function Pages({ auth }) {
  return /* @__PURE__ */ jsxs(
    Authenticated,
    {
      user: auth.user,
      header: /* @__PURE__ */ jsx("h2", { className: "font-serif font-semibold text-xl text-white leading-tight", children: "Gestione Pagine" }),
      children: [
        /* @__PURE__ */ jsx(Head, { title: "Gestione Pagine" }),
        /* @__PURE__ */ jsx("div", { className: "py-6", children: /* @__PURE__ */ jsxs(Card, { className: "border-[#1C2333] bg-[#131823]", children: [
          /* @__PURE__ */ jsxs(CardHeader, { className: "border-b border-[#1C2333]/50 pb-6", children: [
            /* @__PURE__ */ jsxs(CardTitle, { className: "text-white flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(FileText, { className: "h-5 w-5 text-indigo-400" }),
              "Elenco Pagine Statiche"
            ] }),
            /* @__PURE__ */ jsx(CardDescription, { className: "text-slate-400", children: "Modifica i contenuti delle pagine statiche istituzionali." })
          ] }),
          /* @__PURE__ */ jsx(CardContent, { className: "p-6", children: /* @__PURE__ */ jsx("div", { className: "text-sm text-slate-400 font-mono italic", children: "Modulo pagine statiche pronto." }) })
        ] }) })
      ]
    }
  );
}
export {
  Pages as default
};
