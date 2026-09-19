import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useRef, useMemo, useEffect } from "react";
import { A as Authenticated } from "./AuthenticatedLayout-DTDrBR2Y.mjs";
import { useForm, Head, Link, router } from "@inertiajs/react";
import { C as Card, c as CardHeader, d as CardTitle, b as CardDescription, a as CardContent } from "./card-CC0R9nk3.mjs";
import { M as Modal } from "./Modal-C7pW1JIc.mjs";
import { I as InputError } from "./InputError-cRVTeK4i.mjs";
import { Plus, Search, X, Pencil, Trash2 } from "lucide-react";
import "./ApplicationLogo-CQvrqD8g.mjs";
import "./SeoHead-Db0AKnQ7.mjs";
import "@headlessui/react";
function Categories({
  auth,
  categories = { data: [], links: [] },
  filters = {}
}) {
  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState(filters.q || "");
  const debounceRef = useRef(null);
  const rows = useMemo(() => categories?.data || [], [categories]);
  const links = useMemo(() => categories?.links || [], [categories]);
  const createForm = useForm({
    name: "",
    slug: "",
    description: "",
    is_active: true
  });
  const editForm = useForm({
    _method: "put",
    name: "",
    slug: "",
    description: "",
    is_active: true
  });
  const applySearch = (q) => {
    router.get(
      route("admin.categories.index"),
      { q },
      { preserveState: true, preserveScroll: true, replace: true }
    );
  };
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);
  const handleSearchChange = (value) => {
    setSearch(value);
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    debounceRef.current = setTimeout(() => applySearch(value), 300);
  };
  const openEdit = (category) => {
    setEditingId(category.id);
    editForm.setData({
      _method: "put",
      name: category.name || "",
      slug: category.slug || "",
      description: category.description || "",
      is_active: Boolean(category.is_active)
    });
    setShowEdit(true);
  };
  const handleDelete = (category) => {
    if (!confirm(`Eliminare la categoria "${category.name}"?`)) {
      return;
    }
    router.delete(route("admin.categories.destroy", category.id), {
      preserveScroll: true,
      preserveState: true
    });
  };
  return /* @__PURE__ */ jsxs(
    Authenticated,
    {
      user: auth.user,
      header: /* @__PURE__ */ jsx("h2", { className: "font-serif font-semibold text-xl text-white leading-tight", children: "Gestione Categorie" }),
      children: [
        /* @__PURE__ */ jsx(Head, { title: "Gestione Categorie" }),
        /* @__PURE__ */ jsx("div", { className: "py-6", children: /* @__PURE__ */ jsxs(Card, { className: "border-[#1C2333] bg-[#131823]", children: [
          /* @__PURE__ */ jsxs(CardHeader, { className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#1C2333]/50 pb-6", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(CardTitle, { className: "text-white", children: "Lista Categorie" }),
              /* @__PURE__ */ jsx(CardDescription, { className: "text-slate-400", children: "Classificazione degli articoli geopolitici e dei flussi AI." })
            ] }),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => setShowCreate(true),
                className: "inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 active:bg-indigo-800 shadow-sm",
                children: [
                  /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
                  "Nuova Categoria"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs(CardContent, { className: "p-6", children: [
            /* @__PURE__ */ jsx("div", { className: "mb-6 max-w-md", children: /* @__PURE__ */ jsxs("div", { className: "relative rounded-md shadow-sm", children: [
              /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3", children: /* @__PURE__ */ jsx(Search, { className: "h-4 w-4 text-slate-500" }) }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  className: "w-full rounded-md border border-[#1C2333] bg-[#0E1116] pl-9 pr-8 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-indigo-500 transition duration-150",
                  placeholder: "Cerca categoria...",
                  value: search,
                  onChange: (e) => handleSearchChange(e.target.value)
                }
              ),
              search && /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: () => handleSearchChange(""),
                  className: "absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500 hover:text-white",
                  children: /* @__PURE__ */ jsx(X, { className: "h-4 w-4" })
                }
              )
            ] }) }),
            /* @__PURE__ */ jsx("div", { className: "overflow-x-auto rounded-xl border border-[#1C2333] bg-[#0E1116]", children: /* @__PURE__ */ jsxs("table", { className: "min-w-full text-sm divide-y divide-[#1C2333]", children: [
              /* @__PURE__ */ jsx("thead", { className: "bg-[#111622] text-slate-400 font-mono text-xs uppercase tracking-wider", children: /* @__PURE__ */ jsxs("tr", { children: [
                /* @__PURE__ */ jsx("th", { className: "py-3 px-6 text-left font-semibold", children: "ID" }),
                /* @__PURE__ */ jsx("th", { className: "py-3 px-6 text-left font-semibold", children: "Nome" }),
                /* @__PURE__ */ jsx("th", { className: "py-3 px-6 text-left font-semibold", children: "Slug" }),
                /* @__PURE__ */ jsx("th", { className: "py-3 px-6 text-left font-semibold", children: "Stato" }),
                /* @__PURE__ */ jsx("th", { className: "py-3 px-6 text-right font-semibold", children: "Azioni" })
              ] }) }),
              /* @__PURE__ */ jsxs("tbody", { className: "divide-y divide-[#1C2333]/50", children: [
                rows.length === 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { className: "py-8 text-center text-slate-400 font-medium", colSpan: "5", children: "Nessuna categoria presente." }) }),
                rows.map((category) => /* @__PURE__ */ jsxs("tr", { className: "hover:bg-[#1C2333]/20 transition duration-150 text-slate-300", children: [
                  /* @__PURE__ */ jsx("td", { className: "py-4 px-6 font-mono text-xs text-slate-500", children: category.id }),
                  /* @__PURE__ */ jsx("td", { className: "py-4 px-6 text-white font-semibold", children: category.name }),
                  /* @__PURE__ */ jsx("td", { className: "py-4 px-6 font-mono text-xs text-indigo-400", children: category.slug }),
                  /* @__PURE__ */ jsx("td", { className: "py-4 px-6", children: /* @__PURE__ */ jsxs(
                    "span",
                    {
                      className: `inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold border uppercase tracking-wider ${category.is_active ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-slate-500/10 text-slate-400 border-slate-500/20"}`,
                      children: [
                        /* @__PURE__ */ jsx("span", { className: `h-1.5 w-1.5 rounded-full mr-1.5 ${category.is_active ? "bg-emerald-500" : "bg-slate-500"}` }),
                        category.is_active ? "Attiva" : "Disattiva"
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsx("td", { className: "py-4 px-6", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-end gap-2", children: [
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => openEdit(category),
                        className: "inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#1C2333] bg-[#111622] text-slate-300 hover:text-white hover:bg-[#1C2333] transition",
                        "aria-label": "Modifica",
                        children: /* @__PURE__ */ jsx(Pencil, { className: "h-3.5 w-3.5" })
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => handleDelete(category),
                        className: "inline-flex h-8 w-8 items-center justify-center rounded-md border border-rose-500/20 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 hover:text-rose-300 transition",
                        "aria-label": "Elimina",
                        children: /* @__PURE__ */ jsx(Trash2, { className: "h-3.5 w-3.5" })
                      }
                    )
                  ] }) })
                ] }, category.id))
              ] })
            ] }) }),
            links.length > 3 && /* @__PURE__ */ jsx("div", { className: "mt-6 flex flex-wrap items-center justify-end gap-2", children: links.map((link, idx) => {
              const label = link.label.replace("&laquo;", "«").replace("&raquo;", "»");
              if (!link.url) {
                return /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: "rounded-md border border-[#1C2333] px-3 py-1.5 text-xs font-semibold text-slate-500 bg-[#111622]",
                    children: label
                  },
                  `${idx}-${label}`
                );
              }
              return /* @__PURE__ */ jsx(
                Link,
                {
                  href: link.url,
                  preserveScroll: true,
                  preserveState: true,
                  className: `rounded-md border px-3 py-1.5 text-xs font-semibold transition ${link.active ? "border-indigo-500 bg-indigo-600 text-white shadow-sm" : "border-[#1C2333] bg-[#111622] text-slate-300 hover:bg-[#1C2333] hover:text-white"}`,
                  children: label
                },
                `${idx}-${label}`
              );
            }) })
          ] })
        ] }) }),
        /* @__PURE__ */ jsx(Modal, { show: showCreate, onClose: () => setShowCreate(false), maxWidth: "lg", children: /* @__PURE__ */ jsxs("div", { className: "p-6", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-lg font-serif font-semibold text-white border-b border-[#1C2333] pb-3", children: "Nuova Categoria" }),
          /* @__PURE__ */ jsxs(
            "form",
            {
              onSubmit: (e) => {
                e.preventDefault();
                createForm.post(route("admin.categories.store"), {
                  preserveScroll: true,
                  onSuccess: () => {
                    setShowCreate(false);
                    createForm.reset();
                  }
                });
              },
              className: "mt-5 space-y-4",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsx("label", { className: "text-xs font-bold uppercase tracking-wider text-slate-400", children: "Nome" }),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      className: "w-full rounded-md border border-[#1C2333] bg-[#0E1116] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:ring-indigo-500 placeholder-slate-500 transition",
                      value: createForm.data.name,
                      onChange: (e) => createForm.setData("name", e.target.value),
                      placeholder: "es. Politica Estera",
                      required: true
                    }
                  ),
                  /* @__PURE__ */ jsx(InputError, { message: createForm.errors.name, className: "mt-1" })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsx("label", { className: "text-xs font-bold uppercase tracking-wider text-slate-400", children: "Slug (opzionale)" }),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      className: "w-full rounded-md border border-[#1C2333] bg-[#0E1116] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:ring-indigo-500 placeholder-slate-500 transition",
                      value: createForm.data.slug,
                      onChange: (e) => createForm.setData("slug", e.target.value),
                      placeholder: "es. politica-estera"
                    }
                  ),
                  /* @__PURE__ */ jsx(InputError, { message: createForm.errors.slug, className: "mt-1" })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsx("label", { className: "text-xs font-bold uppercase tracking-wider text-slate-400", children: "Descrizione" }),
                  /* @__PURE__ */ jsx(
                    "textarea",
                    {
                      rows: "3",
                      className: "w-full rounded-md border border-[#1C2333] bg-[#0E1116] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:ring-indigo-500 placeholder-slate-500 transition",
                      value: createForm.data.description,
                      onChange: (e) => createForm.setData("description", e.target.value),
                      placeholder: "Fornisci una descrizione per questa categoria..."
                    }
                  ),
                  /* @__PURE__ */ jsx(InputError, { message: createForm.errors.description, className: "mt-1" })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "pt-2", children: /* @__PURE__ */ jsxs("label", { className: "inline-flex items-center gap-2.5 text-sm text-slate-300 hover:text-white cursor-pointer select-none", children: [
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "rounded border-[#1C2333] bg-[#0E1116] text-indigo-600 focus:ring-indigo-500 focus:ring-offset-[#131823]",
                      checked: createForm.data.is_active,
                      onChange: (e) => createForm.setData("is_active", e.target.checked)
                    }
                  ),
                  "Categoria attiva"
                ] }) }),
                /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-3 pt-4 border-t border-[#1C2333] mt-6", children: [
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setShowCreate(false),
                      className: "rounded-md border border-[#1C2333] bg-[#111622] hover:bg-[#1C2333] px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white transition",
                      children: "Annulla"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "submit",
                      disabled: createForm.processing,
                      className: "rounded-md bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 px-4 py-2 text-sm font-semibold text-white shadow-sm transition",
                      children: createForm.processing ? "Salvataggio..." : "Salva"
                    }
                  )
                ] })
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ jsx(Modal, { show: showEdit, onClose: () => setShowEdit(false), maxWidth: "lg", children: /* @__PURE__ */ jsxs("div", { className: "p-6", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-lg font-serif font-semibold text-white border-b border-[#1C2333] pb-3", children: "Modifica Categoria" }),
          /* @__PURE__ */ jsxs(
            "form",
            {
              onSubmit: (e) => {
                e.preventDefault();
                if (!editingId) {
                  return;
                }
                editForm.post(route("admin.categories.update", editingId), {
                  preserveScroll: true,
                  onSuccess: () => {
                    setShowEdit(false);
                    setEditingId(null);
                  }
                });
              },
              className: "mt-5 space-y-4",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsx("label", { className: "text-xs font-bold uppercase tracking-wider text-slate-400", children: "Nome" }),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      className: "w-full rounded-md border border-[#1C2333] bg-[#0E1116] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:ring-indigo-500 transition",
                      value: editForm.data.name,
                      onChange: (e) => editForm.setData("name", e.target.value),
                      required: true
                    }
                  ),
                  /* @__PURE__ */ jsx(InputError, { message: editForm.errors.name, className: "mt-1" })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsx("label", { className: "text-xs font-bold uppercase tracking-wider text-slate-400", children: "Slug" }),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      className: "w-full rounded-md border border-[#1C2333] bg-[#0E1116] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:ring-indigo-500 transition",
                      value: editForm.data.slug,
                      onChange: (e) => editForm.setData("slug", e.target.value)
                    }
                  ),
                  /* @__PURE__ */ jsx(InputError, { message: editForm.errors.slug, className: "mt-1" })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsx("label", { className: "text-xs font-bold uppercase tracking-wider text-slate-400", children: "Descrizione" }),
                  /* @__PURE__ */ jsx(
                    "textarea",
                    {
                      rows: "3",
                      className: "w-full rounded-md border border-[#1C2333] bg-[#0E1116] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:ring-indigo-500 transition",
                      value: editForm.data.description,
                      onChange: (e) => editForm.setData("description", e.target.value)
                    }
                  ),
                  /* @__PURE__ */ jsx(InputError, { message: editForm.errors.description, className: "mt-1" })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "pt-2", children: /* @__PURE__ */ jsxs("label", { className: "inline-flex items-center gap-2.5 text-sm text-slate-300 hover:text-white cursor-pointer select-none", children: [
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "rounded border-[#1C2333] bg-[#0E1116] text-indigo-600 focus:ring-indigo-500 focus:ring-offset-[#131823]",
                      checked: editForm.data.is_active,
                      onChange: (e) => editForm.setData("is_active", e.target.checked)
                    }
                  ),
                  "Categoria attiva"
                ] }) }),
                /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-3 pt-4 border-t border-[#1C2333] mt-6", children: [
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setShowEdit(false),
                      className: "rounded-md border border-[#1C2333] bg-[#111622] hover:bg-[#1C2333] px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white transition",
                      children: "Annulla"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "submit",
                      disabled: editForm.processing,
                      className: "rounded-md bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 px-4 py-2 text-sm font-semibold text-white shadow-sm transition",
                      children: editForm.processing ? "Aggiornamento..." : "Aggiorna"
                    }
                  )
                ] })
              ]
            }
          )
        ] }) })
      ]
    }
  );
}
export {
  Categories as default
};
