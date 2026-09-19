import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { A as Authenticated } from "./AuthenticatedLayout-DTDrBR2Y.mjs";
import { usePage, useForm, Head } from "@inertiajs/react";
import { C as Card, c as CardHeader, d as CardTitle, b as CardDescription, a as CardContent } from "./card-CC0R9nk3.mjs";
import { Settings as Settings$1, Share2, Layout, CheckCircle, Save } from "lucide-react";
import { I as InputError } from "./InputError-cRVTeK4i.mjs";
import "./ApplicationLogo-CQvrqD8g.mjs";
import "./SeoHead-Db0AKnQ7.mjs";
import "@headlessui/react";
function Settings({ auth, settings }) {
  const [activeTab, setActiveTab] = useState("general");
  const [successMessage, setSuccessMessage] = useState(null);
  const { flash } = usePage().props;
  const { data, setData, put, processing, errors } = useForm({
    site_name: settings?.site_name || "",
    site_subtitle: settings?.site_subtitle || "",
    footer_subtitle: settings?.footer_subtitle || "",
    footer_disclaimer: settings?.footer_disclaimer || "",
    footer_copyright: settings?.footer_copyright || "",
    twitter_handle: settings?.twitter_handle || "",
    telegram_link: settings?.telegram_link || "",
    linkedin_link: settings?.linkedin_link || ""
  });
  const submit = (e) => {
    e.preventDefault();
    put(route("admin.settings.update", "all"), {
      preserveScroll: true,
      onSuccess: () => {
        setSuccessMessage("Configurazione salvata con successo e cache aggiornata!");
        setTimeout(() => setSuccessMessage(null), 5e3);
      }
    });
  };
  const tabs = [
    { id: "general", label: "Generali", Icon: Settings$1, desc: "Branding e titoli principali del blog" },
    { id: "social", label: "Social Media", Icon: Share2, desc: "Profili social e icone condizionali" },
    { id: "footer", label: "Footer", Icon: Layout, desc: "Testi, disclaimer e copyright a piè di pagina" }
  ];
  const labelStyle = "text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5";
  const inputStyle = "w-full rounded-md border border-[#1C2333] bg-[#0E1116] text-white px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500 placeholder-slate-500 transition duration-150 shadow-sm";
  return /* @__PURE__ */ jsxs(
    Authenticated,
    {
      user: auth.user,
      header: /* @__PURE__ */ jsx("h2", { className: "text-xl font-serif font-semibold leading-tight text-white", children: "Impostazioni Blog" }),
      children: [
        /* @__PURE__ */ jsx(Head, { title: "Impostazioni Blog" }),
        /* @__PURE__ */ jsx("div", { className: "py-6", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 gap-6 md:grid-cols-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-2 md:col-span-1", children: [
            /* @__PURE__ */ jsx("div", { className: "bg-[#131823] border border-[#1C2333] rounded-xl p-2.5 space-y-1", children: tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveTab(tab.id),
                  className: `flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium transition ${isActive ? "bg-indigo-600/10 text-indigo-400 border-l-4 border-indigo-500 shadow-sm" : "text-slate-400 hover:bg-[#1C2333]/50 hover:text-white border-l-4 border-transparent"}`,
                  children: [
                    /* @__PURE__ */ jsx(tab.Icon, { className: `h-4 w-4 shrink-0 ${isActive ? "text-indigo-400" : "text-slate-500"}` }),
                    /* @__PURE__ */ jsxs("div", { children: [
                      /* @__PURE__ */ jsx("div", { className: "font-semibold text-xs uppercase tracking-wider", children: tab.label }),
                      /* @__PURE__ */ jsx("p", { className: "text-[10px] text-slate-500 font-normal hidden sm:block mt-0.5 leading-tight", children: tab.desc })
                    ] })
                  ]
                },
                tab.id
              );
            }) }),
            /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-indigo-500/10 border border-indigo-500/20 p-4 mt-6", children: [
              /* @__PURE__ */ jsx("h4", { className: "text-[10px] font-bold uppercase tracking-wider text-indigo-400", children: "Note sulle Performance" }),
              /* @__PURE__ */ jsx("p", { className: "mt-1.5 text-xs text-slate-400 leading-relaxed", children: "I dati sono gestiti tramite un sistema di cache ad alte prestazioni (Redis). All'aggiornamento, la cache viene allineata in tempo reale senza caricare il database principale durante la navigazione degli utenti." })
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "md:col-span-3", children: /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "space-y-6", children: [
            successMessage && /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-4 text-emerald-400 shadow-sm animate-fade-in", children: [
              /* @__PURE__ */ jsx(CheckCircle, { className: "h-5 w-5 shrink-0 text-emerald-400" }),
              /* @__PURE__ */ jsx("span", { className: "text-sm font-medium", children: successMessage })
            ] }),
            (flash?.success || flash?.message) && !successMessage && /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-4 text-emerald-400 shadow-sm", children: [
              /* @__PURE__ */ jsx(CheckCircle, { className: "h-5 w-5 shrink-0 text-emerald-400" }),
              /* @__PURE__ */ jsx("span", { className: "text-sm font-medium", children: flash.success || flash.message })
            ] }),
            activeTab === "general" && /* @__PURE__ */ jsxs(Card, { className: "shadow-sm border-[#1C2333] bg-[#131823]", children: [
              /* @__PURE__ */ jsxs(CardHeader, { className: "border-b border-[#1C2333]/50 pb-5", children: [
                /* @__PURE__ */ jsxs(CardTitle, { className: "text-white flex items-center gap-2", children: [
                  /* @__PURE__ */ jsx(Settings$1, { className: "h-5 w-5 text-indigo-400" }),
                  "Branding & Informazioni Generali"
                ] }),
                /* @__PURE__ */ jsx(CardDescription, { className: "text-slate-400", children: "Personalizza il nome principale e il sottotitolo visibile nell'header del frontend." })
              ] }),
              /* @__PURE__ */ jsxs(CardContent, { className: "p-6 space-y-6", children: [
                /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsx("label", { className: labelStyle, children: "Nome del Blog / Sito" }),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "text",
                      value: data.site_name,
                      onChange: (e) => setData("site_name", e.target.value),
                      className: inputStyle,
                      placeholder: "es. Linea di gioco",
                      required: true
                    }
                  ),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 mt-1", children: "Questo nome compare nell'header, nel footer e nei meta tag del sito." }),
                  /* @__PURE__ */ jsx(InputError, { message: errors.site_name })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsx("label", { className: labelStyle, children: "Sotto-titolo o Tagline" }),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "text",
                      value: data.site_subtitle,
                      onChange: (e) => setData("site_subtitle", e.target.value),
                      className: inputStyle,
                      placeholder: "es. Geopolitica",
                      required: true
                    }
                  ),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 mt-1", children: "Sotto-titolo secondario posizionato sotto il nome principale nell'header." }),
                  /* @__PURE__ */ jsx(InputError, { message: errors.site_subtitle })
                ] })
              ] })
            ] }),
            activeTab === "social" && /* @__PURE__ */ jsxs(Card, { className: "shadow-sm border-[#1C2333] bg-[#131823]", children: [
              /* @__PURE__ */ jsxs(CardHeader, { className: "border-b border-[#1C2333]/50 pb-5", children: [
                /* @__PURE__ */ jsxs(CardTitle, { className: "text-white flex items-center gap-2", children: [
                  /* @__PURE__ */ jsx(Share2, { className: "h-5 w-5 text-indigo-400" }),
                  "Collegamenti Social Media"
                ] }),
                /* @__PURE__ */ jsx(CardDescription, { className: "text-slate-400", children: "Inserisci i riferimenti dei tuoi profili. Se lasciati vuoti, le icone corrispondenti non verranno mostrate nel footer del sito." })
              ] }),
              /* @__PURE__ */ jsxs(CardContent, { className: "p-6 space-y-6", children: [
                /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsx("label", { className: labelStyle, children: "Username X (ex Twitter)" }),
                  /* @__PURE__ */ jsxs("div", { className: "relative rounded-md shadow-sm mt-1.5", children: [
                    /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3", children: /* @__PURE__ */ jsx("span", { className: "text-slate-500 text-sm", children: "x.com/" }) }),
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        type: "text",
                        value: data.twitter_handle,
                        onChange: (e) => setData("twitter_handle", e.target.value),
                        className: "w-full rounded-md border border-[#1C2333] bg-[#0E1116] text-white pl-14 pr-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500 placeholder-slate-500 transition duration-150 shadow-sm",
                        placeholder: "mio_profilo"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 mt-1", children: "Inserisci solo lo username finale (senza la chiocciola @ o l'intero URL)." }),
                  /* @__PURE__ */ jsx(InputError, { message: errors.twitter_handle })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsx("label", { className: labelStyle, children: "Link Canale Telegram" }),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "url",
                      value: data.telegram_link,
                      onChange: (e) => setData("telegram_link", e.target.value),
                      className: inputStyle,
                      placeholder: "https://t.me/mio_canale"
                    }
                  ),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 mt-1", children: "Inserisci l'indirizzo web completo (es. https://t.me/...)" }),
                  /* @__PURE__ */ jsx(InputError, { message: errors.telegram_link })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsx("label", { className: labelStyle, children: "Link Pagina LinkedIn" }),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "url",
                      value: data.linkedin_link,
                      onChange: (e) => setData("linkedin_link", e.target.value),
                      className: inputStyle,
                      placeholder: "https://linkedin.com/company/mia-pagina"
                    }
                  ),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 mt-1", children: "Inserisci l'indirizzo web completo di LinkedIn." }),
                  /* @__PURE__ */ jsx(InputError, { message: errors.linkedin_link })
                ] })
              ] })
            ] }),
            activeTab === "footer" && /* @__PURE__ */ jsxs(Card, { className: "shadow-sm border-[#1C2333] bg-[#131823]", children: [
              /* @__PURE__ */ jsxs(CardHeader, { className: "border-b border-[#1C2333]/50 pb-5", children: [
                /* @__PURE__ */ jsxs(CardTitle, { className: "text-white flex items-center gap-2", children: [
                  /* @__PURE__ */ jsx(Layout, { className: "h-5 w-5 text-indigo-400" }),
                  "Sezione Footer & Avvisi"
                ] }),
                /* @__PURE__ */ jsx(CardDescription, { className: "text-slate-400", children: "Personalizza i testi, i disclaimer informativi e i copyright posizionati nel footer di ogni pagina." })
              ] }),
              /* @__PURE__ */ jsxs(CardContent, { className: "p-6 space-y-6", children: [
                /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsx("label", { className: labelStyle, children: "Sottotitolo Breve" }),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "text",
                      value: data.footer_subtitle,
                      onChange: (e) => setData("footer_subtitle", e.target.value),
                      className: inputStyle,
                      placeholder: "es. Osservatorio geopolitico e strategico."
                    }
                  ),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 mt-1", children: "Piccola frase descrittiva posta sotto il nome principale." }),
                  /* @__PURE__ */ jsx(InputError, { message: errors.footer_subtitle })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsx("label", { className: labelStyle, children: "Disclaimer / Avvertenze sulle fonti" }),
                  /* @__PURE__ */ jsx(
                    "textarea",
                    {
                      rows: 4,
                      value: data.footer_disclaimer,
                      onChange: (e) => setData("footer_disclaimer", e.target.value),
                      className: inputStyle,
                      placeholder: "Inserisci la nota legale o informativa circa l'origine dei contenuti..."
                    }
                  ),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 mt-1", children: "Avviso legale utile per dichiarare la natura aggregativa o editoriale delle notizie." }),
                  /* @__PURE__ */ jsx(InputError, { message: errors.footer_disclaimer })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsx("label", { className: labelStyle, children: "Testo di Copyright" }),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "text",
                      value: data.footer_copyright,
                      onChange: (e) => setData("footer_copyright", e.target.value),
                      className: inputStyle,
                      placeholder: "es. Linea di Gioco. Tutti i diritti riservati."
                    }
                  ),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 mt-1", children: "L'anno corrente viene generato automaticamente davanti a questo testo (es. © 2026 [Testo copyright])." }),
                  /* @__PURE__ */ jsx(InputError, { message: errors.footer_copyright })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "flex justify-end gap-3 pt-4 border-t border-[#1C2333]/50", children: /* @__PURE__ */ jsxs(
              "button",
              {
                type: "submit",
                disabled: processing,
                className: "rounded-md bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-150 flex items-center gap-2",
                children: [
                  /* @__PURE__ */ jsx(Save, { className: "h-4 w-4" }),
                  processing ? "Salvataggio..." : "Salva Impostazioni"
                ]
              }
            ) })
          ] }) })
        ] }) })
      ]
    }
  );
}
export {
  Settings as default
};
