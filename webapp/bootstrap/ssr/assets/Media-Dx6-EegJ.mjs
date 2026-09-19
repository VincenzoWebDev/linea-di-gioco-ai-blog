import { jsxs, jsx } from "react/jsx-runtime";
import { A as Authenticated } from "./AuthenticatedLayout-DTDrBR2Y.mjs";
import { Head } from "@inertiajs/react";
import { C as Card, c as CardHeader, d as CardTitle, b as CardDescription, a as CardContent } from "./card-CC0R9nk3.mjs";
import { Image } from "lucide-react";
import "react";
import "./ApplicationLogo-CQvrqD8g.mjs";
import "./SeoHead-Db0AKnQ7.mjs";
import "@headlessui/react";
function Media({ auth }) {
  return /* @__PURE__ */ jsxs(
    Authenticated,
    {
      user: auth.user,
      header: /* @__PURE__ */ jsx("h2", { className: "font-serif font-semibold text-xl text-white leading-tight", children: "Libreria Media" }),
      children: [
        /* @__PURE__ */ jsx(Head, { title: "Libreria Media" }),
        /* @__PURE__ */ jsx("div", { className: "py-6", children: /* @__PURE__ */ jsxs(Card, { className: "border-[#1C2333] bg-[#131823]", children: [
          /* @__PURE__ */ jsxs(CardHeader, { className: "border-b border-[#1C2333]/50 pb-6", children: [
            /* @__PURE__ */ jsxs(CardTitle, { className: "text-white flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(Image, { className: "h-5 w-5 text-indigo-400" }),
              "Gestione File e Media"
            ] }),
            /* @__PURE__ */ jsx(CardDescription, { className: "text-slate-400", children: "Carica e organizza le copertine degli articoli geopolitici." })
          ] }),
          /* @__PURE__ */ jsx(CardContent, { className: "p-6", children: /* @__PURE__ */ jsx("div", { className: "text-sm text-slate-400 font-mono italic", children: "Modulo libreria media pronto." }) })
        ] }) })
      ]
    }
  );
}
export {
  Media as default
};
