import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect, useRef, useMemo } from "react";
import { A as Authenticated } from "./AuthenticatedLayout-DLtSQ05l.mjs";
import { router, useForm, Head } from "@inertiajs/react";
import { Pencil, Trash2, Plus, Upload } from "lucide-react";
import { C as Card, c as CardHeader, d as CardTitle, b as CardDescription, a as CardContent } from "./card-CC0R9nk3.mjs";
import { A as AdminPagination } from "./AdminPagination-D6_hrmXq.mjs";
import { f as formatDateSlash } from "./formatters-BAb3XZ2i.mjs";
import { M as Modal } from "./Modal-C7pW1JIc.mjs";
import { I as InputError } from "./InputError-cRVTeK4i.mjs";
import "./ApplicationLogo-CQvrqD8g.mjs";
import "./SeoHead-Db0AKnQ7.mjs";
import "@headlessui/react";
function PostsFilters({
  filters,
  categories = [],
  onChange,
  onReset
}) {
  const inputStyle = "w-full rounded-md border border-[#1C2333] bg-[#0E1116] text-white px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500 placeholder-slate-500 transition duration-150";
  const buttonStyle = "rounded-md border border-[#1C2333] bg-[#111622] hover:bg-[#1C2333] text-slate-300 hover:text-white px-4 py-2 text-sm font-semibold transition duration-150";
  return /* @__PURE__ */ jsxs("div", { className: "mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6 bg-[#111622]/50 p-4 rounded-xl border border-[#1C2333]/50", children: [
    /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-400", children: "Cerca" }),
      /* @__PURE__ */ jsx(
        "input",
        {
          className: inputStyle,
          placeholder: "Titolo, slug, ID...",
          value: filters.q,
          onChange: (e) => onChange({ q: e.target.value }, { debounce: true })
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-400", children: "Stato" }),
      /* @__PURE__ */ jsxs(
        "select",
        {
          className: inputStyle,
          value: filters.status,
          onChange: (e) => onChange({ status: e.target.value }),
          children: [
            /* @__PURE__ */ jsx("option", { value: "", className: "bg-[#0E1116]", children: "Tutti gli stati" }),
            /* @__PURE__ */ jsx("option", { value: "draft", className: "bg-[#0E1116]", children: "Draft" }),
            /* @__PURE__ */ jsx("option", { value: "review", className: "bg-[#0E1116]", children: "Review" }),
            /* @__PURE__ */ jsx("option", { value: "published", className: "bg-[#0E1116]", children: "Published" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-400", children: "Creatore" }),
      /* @__PURE__ */ jsxs(
        "select",
        {
          className: inputStyle,
          value: filters.created_by,
          onChange: (e) => onChange({ created_by: e.target.value }),
          children: [
            /* @__PURE__ */ jsx("option", { value: "", className: "bg-[#0E1116]", children: "Tutti i creatori" }),
            /* @__PURE__ */ jsx("option", { value: "admin", className: "bg-[#0E1116]", children: "Admin (Umano)" }),
            /* @__PURE__ */ jsx("option", { value: "ai", className: "bg-[#0E1116]", children: "AI Pipeline" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-400", children: "Pubblicazione" }),
      /* @__PURE__ */ jsxs(
        "select",
        {
          className: inputStyle,
          value: filters.publication,
          onChange: (e) => onChange({ publication: e.target.value }),
          children: [
            /* @__PURE__ */ jsx("option", { value: "", className: "bg-[#0E1116]", children: "Tutte le opzioni" }),
            /* @__PURE__ */ jsx("option", { value: "published", className: "bg-[#0E1116]", children: "Pubblicati" }),
            /* @__PURE__ */ jsx("option", { value: "unpublished", className: "bg-[#0E1116]", children: "Non pubblicati" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-400", children: "Categoria" }),
      /* @__PURE__ */ jsxs(
        "select",
        {
          className: inputStyle,
          value: filters.category_ids || "",
          onChange: (e) => onChange({ category_ids: e.target.value }),
          children: [
            /* @__PURE__ */ jsx("option", { value: "", className: "bg-[#0E1116]", children: "Tutte le categorie" }),
            categories.map((category) => /* @__PURE__ */ jsx("option", { value: String(category.id), className: "bg-[#0E1116]", children: category.name }, category.id))
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-400", children: "Per Pagina" }),
      /* @__PURE__ */ jsxs(
        "select",
        {
          className: inputStyle,
          value: filters.per_page,
          onChange: (e) => onChange({ per_page: e.target.value }),
          children: [
            /* @__PURE__ */ jsx("option", { value: "10", className: "bg-[#0E1116]", children: "10 per pagina" }),
            /* @__PURE__ */ jsx("option", { value: "15", className: "bg-[#0E1116]", children: "15 per pagina" }),
            /* @__PURE__ */ jsx("option", { value: "25", className: "bg-[#0E1116]", children: "25 per pagina" }),
            /* @__PURE__ */ jsx("option", { value: "50", className: "bg-[#0E1116]", children: "50 per pagina" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "flex items-end justify-end sm:col-span-2 lg:col-span-6 pt-2", children: /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        onClick: onReset,
        className: buttonStyle,
        children: "Reset Filtri"
      }
    ) })
  ] });
}
const STATUS_STYLES = {
  draft: "bg-slate-500/10 text-slate-400 border border-slate-500/20",
  review: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  published: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
};
const DEFAULT_POST_FILTERS = {
  q: "",
  status: "",
  created_by: "",
  publication: "",
  category_ids: "",
  per_page: "15"
};
function filtersFromProps(filters = {}) {
  return {
    q: filters.q || "",
    status: filters.status || "",
    created_by: filters.created_by || "",
    publication: filters.publication || "",
    category_ids: filters.category_ids || "",
    per_page: String(filters.per_page || 15)
  };
}
function emptyCreateForm() {
  return {
    title: "",
    slug: "",
    summary: "",
    content: "",
    category_ids: [],
    status: "draft",
    published_at: "",
    cover: null,
    thumb: null
  };
}
function emptyEditForm() {
  return {
    id: null,
    _method: "put",
    ...emptyCreateForm()
  };
}
function articleToEditFormData(article) {
  return {
    id: article.id,
    _method: "put",
    title: article.title || "",
    slug: article.slug || "",
    summary: article.summary || "",
    content: article.content || "",
    category_ids: Array.isArray(article.categories) ? article.categories.map((category) => String(category.id)) : [],
    status: article.status || "draft",
    published_at: article.published_at ? article.published_at.slice(0, 10) : "",
    cover: null,
    thumb: null
  };
}
function storageUrl(path, time = null) {
  if (!path) {
    return null;
  }
  return time ? `/storage/${path}?t=${time}` : `/storage/${path}`;
}
function PostsTableRow({ article, onEdit, onDelete }) {
  return /* @__PURE__ */ jsxs("tr", { className: "hover:bg-[#1C2333]/20 transition duration-150 text-slate-300", children: [
    /* @__PURE__ */ jsx("td", { className: "py-4 px-6 font-mono text-xs text-slate-500", children: article.id }),
    /* @__PURE__ */ jsxs("td", { className: "py-4 px-6", children: [
      /* @__PURE__ */ jsx("div", { className: "font-semibold text-white leading-snug", children: article.title }),
      /* @__PURE__ */ jsx("div", { className: "text-xs font-mono text-slate-500 mt-0.5", children: article.slug })
    ] }),
    /* @__PURE__ */ jsx("td", { className: "py-4 px-6 text-slate-400 font-medium", children: Array.isArray(article.categories) && article.categories.length > 0 ? article.categories.map((category) => category.name).join(", ") : "-" }),
    /* @__PURE__ */ jsx("td", { className: "py-4 px-6", children: /* @__PURE__ */ jsx(
      "span",
      {
        className: `inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider ${STATUS_STYLES[article.status] || STATUS_STYLES.draft}`,
        children: article.status
      }
    ) }),
    /* @__PURE__ */ jsx("td", { className: "py-4 px-6 text-slate-400 font-mono text-xs", children: formatDateSlash(article.published_at) || "-" }),
    /* @__PURE__ */ jsx("td", { className: "py-4 px-6 text-slate-500 font-mono text-xs", children: formatDateSlash(article.created_at) }),
    /* @__PURE__ */ jsx("td", { className: "py-4 px-6", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-end gap-2", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          onClick: () => onEdit(article),
          className: "inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#1C2333] bg-[#111622] text-slate-300 hover:text-white hover:bg-[#1C2333] transition",
          "aria-label": "Modifica",
          children: /* @__PURE__ */ jsx(Pencil, { className: "h-3.5 w-3.5" })
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          onClick: () => onDelete(article),
          className: "inline-flex h-8 w-8 items-center justify-center rounded-md border border-rose-500/20 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 hover:text-rose-300 transition",
          "aria-label": "Elimina",
          children: /* @__PURE__ */ jsx(Trash2, { className: "h-3.5 w-3.5" })
        }
      )
    ] }) })
  ] });
}
function PostsTable({
  articles = [],
  onEdit,
  onDelete,
  onToggleSort,
  sortLabel
}) {
  return /* @__PURE__ */ jsx("div", { className: "overflow-x-auto rounded-xl border border-[#1C2333] bg-[#0E1116] mt-6", children: /* @__PURE__ */ jsxs("table", { className: "min-w-full text-sm divide-y divide-[#1C2333]", children: [
    /* @__PURE__ */ jsx("thead", { className: "bg-[#111622] text-slate-400 font-mono text-xs uppercase tracking-wider", children: /* @__PURE__ */ jsxs("tr", { className: "text-left", children: [
      /* @__PURE__ */ jsx("th", { className: "py-3 px-6 font-semibold", children: /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => onToggleSort("id"), className: "hover:text-white transition", children: [
        "ID ",
        sortLabel("id")
      ] }) }),
      /* @__PURE__ */ jsx("th", { className: "py-3 px-6 font-semibold", children: /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => onToggleSort("title"), className: "hover:text-white transition", children: [
        "Titolo ",
        sortLabel("title")
      ] }) }),
      /* @__PURE__ */ jsx("th", { className: "py-3 px-6 font-semibold", children: "Categorie" }),
      /* @__PURE__ */ jsx("th", { className: "py-3 px-6 font-semibold", children: /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => onToggleSort("status"), className: "hover:text-white transition", children: [
        "Stato ",
        sortLabel("status")
      ] }) }),
      /* @__PURE__ */ jsx("th", { className: "py-3 px-6 font-semibold", children: /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          onClick: () => onToggleSort("published_at"),
          className: "hover:text-white transition",
          children: [
            "Pubblicazione ",
            sortLabel("published_at")
          ]
        }
      ) }),
      /* @__PURE__ */ jsx("th", { className: "py-3 px-6 font-semibold", children: /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => onToggleSort("created_at"), className: "hover:text-white transition", children: [
        "Creato ",
        sortLabel("created_at")
      ] }) }),
      /* @__PURE__ */ jsx("th", { className: "py-3 px-6 text-right font-semibold", children: "Azioni" })
    ] }) }),
    /* @__PURE__ */ jsxs("tbody", { className: "divide-y divide-[#1C2333]/50", children: [
      articles.length === 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { className: "py-8 text-center text-slate-400 font-medium", colSpan: "7", children: "Nessun articolo presente." }) }),
      articles.map((article) => /* @__PURE__ */ jsx(
        PostsTableRow,
        {
          article,
          onEdit,
          onDelete
        },
        article.id
      ))
    ] })
  ] }) });
}
function PostsManagementCard({
  articles = [],
  paginationLinks = [],
  categories = [],
  filters,
  onFilterChange,
  onFilterReset,
  onToggleSort,
  sortLabel,
  onCreateClick,
  onEdit,
  onDelete
}) {
  return /* @__PURE__ */ jsxs(Card, { children: [
    /* @__PURE__ */ jsxs(CardHeader, { className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#1C2333]/50 pb-6", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(CardTitle, { className: "text-white", children: "Gestione Articoli" }),
        /* @__PURE__ */ jsx(CardDescription, { children: "Lista degli articoli geopolitici redatti manualmente o generati dall'AI." })
      ] }),
      /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          onClick: onCreateClick,
          className: "inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 active:bg-indigo-800 shadow-sm",
          children: [
            /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
            "Nuovo Articolo"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs(CardContent, { children: [
      /* @__PURE__ */ jsx(
        PostsFilters,
        {
          filters,
          categories,
          onChange: onFilterChange,
          onReset: onFilterReset
        }
      ),
      /* @__PURE__ */ jsx(
        PostsTable,
        {
          articles,
          onEdit,
          onDelete,
          onToggleSort,
          sortLabel
        }
      ),
      /* @__PURE__ */ jsx(AdminPagination, { links: paginationLinks })
    ] })
  ] });
}
function ArticleCategoryField({
  form,
  categories = [],
  categoryToAdd,
  onCategoryToAddChange,
  onAdd,
  onRemove,
  idPrefix = "article"
}) {
  const selectedIds = form.data.category_ids || [];
  const labelStyle = "text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5";
  const inputStyle = "w-full rounded-md border border-[#1C2333] bg-[#0E1116] text-white px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500 transition duration-150";
  return /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
    /* @__PURE__ */ jsx("label", { className: labelStyle, children: "Categorie Associate" }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mt-1.5", children: [
      /* @__PURE__ */ jsxs(
        "select",
        {
          className: inputStyle,
          value: categoryToAdd,
          onChange: (e) => onCategoryToAddChange(e.target.value),
          children: [
            /* @__PURE__ */ jsx("option", { value: "", className: "bg-[#0E1116]", children: "Associa categoria..." }),
            categories.map((category) => /* @__PURE__ */ jsx("option", { value: String(category.id), className: "bg-[#0E1116]", children: category.name }, category.id))
          ]
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          onClick: onAdd,
          className: "rounded-md border border-[#1C2333] bg-[#111622] hover:bg-[#1C2333] px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white transition duration-150 shrink-0 h-[38px]",
          children: "Aggiungi"
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-2.5 flex flex-wrap gap-1.5", children: selectedIds.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 italic py-1", children: "Nessuna categoria associata." }) : selectedIds.map((categoryId) => {
      const category = categories.find(
        (item) => String(item.id) === String(categoryId)
      );
      return /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          onClick: () => onRemove(categoryId),
          className: "group inline-flex items-center gap-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/10 text-indigo-400 px-3 py-1 text-xs hover:bg-rose-500/10 hover:text-rose-400 hover:border-rose-500/20 transition duration-150 shadow-sm",
          title: "Clicca per rimuovere",
          children: [
            /* @__PURE__ */ jsx("span", { children: category?.name || `ID ${categoryId}` }),
            /* @__PURE__ */ jsx("span", { className: "text-[10px] text-indigo-400/60 group-hover:text-rose-400", children: "×" })
          ]
        },
        `${idPrefix}-cat-${categoryId}`
      );
    }) }),
    /* @__PURE__ */ jsx(InputError, { message: form.errors.category_ids, className: "mt-1" })
  ] });
}
function ArticleImageField({
  label,
  fileName,
  previewUrl,
  existingUrl,
  error,
  onChange
}) {
  const showPreview = previewUrl || existingUrl;
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col space-y-1.5", children: [
    /* @__PURE__ */ jsx("span", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5", children: label }),
    /* @__PURE__ */ jsxs("label", { className: "group cursor-pointer rounded-xl border border-dashed border-[#1C2333] bg-[#111622]/40 p-4 text-sm text-slate-300 transition hover:border-indigo-500/30 hover:bg-[#111622]/80 flex flex-col justify-center min-h-[110px]", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsx("div", { className: "p-2 bg-[#0E1116] border border-[#1C2333] rounded-lg text-slate-400 group-hover:text-indigo-400 transition", children: /* @__PURE__ */ jsx(Upload, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsxs("div", { className: "text-left", children: [
            /* @__PURE__ */ jsx("div", { className: "font-semibold text-slate-200 group-hover:text-white transition", children: fileName || "Scegli un file..." }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 mt-0.5", children: "JPG, PNG, WEBP, GIF" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("span", { className: "rounded-md border border-[#1C2333] bg-[#0E1116] px-3 py-1.5 text-xs font-semibold text-slate-300 transition group-hover:border-indigo-500/30 group-hover:text-white", children: "Sfoglia" })
      ] }),
      showPreview && /* @__PURE__ */ jsx("div", { className: "mt-4 overflow-hidden rounded-lg border border-[#1C2333] bg-[#0E1116] relative group/preview", children: /* @__PURE__ */ jsx(
        "img",
        {
          src: previewUrl || existingUrl,
          alt: `Preview ${label.toLowerCase()}`,
          className: "h-32 w-full object-cover"
        }
      ) }),
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "file",
          accept: "image/*",
          className: "sr-only",
          onChange
        }
      )
    ] }),
    /* @__PURE__ */ jsx(InputError, { message: error, className: "mt-1" })
  ] });
}
function ArticleForm({
  form,
  categories = [],
  categoryPicker,
  coverPreview,
  thumbPreview,
  existingCoverUrl,
  existingThumbUrl,
  idPrefix = "article",
  submitLabel,
  onSubmit,
  onCancel
}) {
  const labelStyle = "text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5";
  const inputStyle = "w-full rounded-md border border-[#1C2333] bg-[#0E1116] text-white px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500 placeholder-slate-500 transition duration-150";
  return /* @__PURE__ */ jsxs("form", { onSubmit, className: "mt-6 space-y-5", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsx("label", { className: labelStyle, children: "Titolo" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            className: inputStyle,
            value: form.data.title,
            onChange: (e) => form.setData("title", e.target.value),
            placeholder: "Inserisci il titolo dell'articolo...",
            required: true
          }
        ),
        /* @__PURE__ */ jsx(InputError, { message: form.errors.title, className: "mt-1" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsx("label", { className: labelStyle, children: "Slug (auto-generato)" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            className: inputStyle,
            value: form.data.slug,
            onChange: (e) => form.setData("slug", e.target.value),
            placeholder: "es. titolo-articolo"
          }
        ),
        /* @__PURE__ */ jsx(InputError, { message: form.errors.slug, className: "mt-1" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsx("label", { className: labelStyle, children: "Sommario / Riassunto Breve" }),
      /* @__PURE__ */ jsx(
        "textarea",
        {
          className: inputStyle,
          rows: "3",
          value: form.data.summary,
          onChange: (e) => form.setData("summary", e.target.value),
          placeholder: "Riassunto visualizzato nell'anteprima..."
        }
      ),
      /* @__PURE__ */ jsx(InputError, { message: form.errors.summary, className: "mt-1" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsx("label", { className: labelStyle, children: "Contenuto dell'articolo (Markdown / HTML)" }),
      /* @__PURE__ */ jsx(
        "textarea",
        {
          className: `${inputStyle} font-sans leading-relaxed`,
          rows: "8",
          value: form.data.content,
          onChange: (e) => form.setData("content", e.target.value),
          placeholder: "Scrivi il corpo principale dell'articolo..."
        }
      ),
      /* @__PURE__ */ jsx(InputError, { message: form.errors.content, className: "mt-1" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [
      /* @__PURE__ */ jsx(
        ArticleCategoryField,
        {
          form,
          categories,
          categoryToAdd: categoryPicker.categoryToAdd,
          onCategoryToAddChange: categoryPicker.setCategoryToAdd,
          onAdd: categoryPicker.add,
          onRemove: categoryPicker.remove,
          idPrefix
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsx("label", { className: labelStyle, children: "Stato di Pubblicazione" }),
        /* @__PURE__ */ jsxs(
          "select",
          {
            className: inputStyle,
            value: form.data.status,
            onChange: (e) => form.setData("status", e.target.value),
            children: [
              /* @__PURE__ */ jsx("option", { value: "draft", className: "bg-[#0E1116]", children: "Draft (Bozza)" }),
              /* @__PURE__ */ jsx("option", { value: "review", className: "bg-[#0E1116]", children: "Review (In Revisione)" }),
              /* @__PURE__ */ jsx("option", { value: "published", className: "bg-[#0E1116]", children: "Published (Pubblicato)" })
            ]
          }
        ),
        /* @__PURE__ */ jsx(InputError, { message: form.errors.status, className: "mt-1" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsx("label", { className: labelStyle, children: "Data di Pubblicazione" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "date",
            className: inputStyle,
            value: form.data.published_at,
            onChange: (e) => form.setData("published_at", e.target.value)
          }
        ),
        /* @__PURE__ */ jsx(InputError, { message: form.errors.published_at, className: "mt-1" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsx(
        ArticleImageField,
        {
          label: "Copertina Principale (Cover)",
          fileName: form.data.cover?.name,
          previewUrl: coverPreview,
          existingUrl: existingCoverUrl,
          error: form.errors.cover,
          onChange: (e) => form.setData("cover", e.target.files[0])
        }
      ),
      /* @__PURE__ */ jsx(
        ArticleImageField,
        {
          label: "Anteprima (Thumbnail)",
          fileName: form.data.thumb?.name,
          previewUrl: thumbPreview,
          existingUrl: existingThumbUrl,
          error: form.errors.thumb,
          onChange: (e) => form.setData("thumb", e.target.files[0])
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-3 pt-4 border-t border-[#1C2333] mt-6", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          onClick: onCancel,
          className: "rounded-md border border-[#1C2333] bg-[#111622] hover:bg-[#1C2333] px-4 py-2.5 text-sm font-semibold text-slate-300 hover:text-white transition duration-150",
          children: "Annulla"
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "submit",
          disabled: form.processing,
          className: "rounded-md bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-150 disabled:opacity-50",
          children: form.processing ? "Salvataggio..." : submitLabel
        }
      )
    ] })
  ] });
}
function CreateArticleModal({
  show,
  onClose,
  form,
  categories,
  categoryPicker,
  coverPreview,
  thumbPreview,
  onSubmit
}) {
  return /* @__PURE__ */ jsx(Modal, { show, onClose, maxWidth: "2xl", children: /* @__PURE__ */ jsxs("div", { className: "p-6", children: [
    /* @__PURE__ */ jsx("h3", { className: "text-lg font-serif font-semibold text-white border-b border-[#1C2333]/50 pb-3", children: "Nuovo Articolo" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-slate-400", children: "Compila i campi sottostanti per redigere o registrare un nuovo report geopolitico." }),
    /* @__PURE__ */ jsx(
      ArticleForm,
      {
        form,
        categories,
        categoryPicker,
        coverPreview,
        thumbPreview,
        idPrefix: "create",
        submitLabel: "Salva",
        onSubmit,
        onCancel: onClose
      }
    )
  ] }) });
}
function EditArticleModal({
  show,
  onClose,
  form,
  article,
  categories,
  categoryPicker,
  coverPreview,
  thumbPreview,
  imageTime,
  onSubmit
}) {
  const existingCoverUrl = article?.cover_path ? storageUrl(article.cover_path, imageTime) : null;
  const existingThumbUrl = article?.thumb_path ? storageUrl(article.thumb_path, imageTime) : null;
  return /* @__PURE__ */ jsx(Modal, { show, onClose, maxWidth: "2xl", children: /* @__PURE__ */ jsxs("div", { className: "p-6", children: [
    /* @__PURE__ */ jsx("h3", { className: "text-lg font-serif font-semibold text-white border-b border-[#1C2333]/50 pb-3", children: "Modifica Articolo" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-slate-400", children: "Aggiorna le informazioni principali o la formattazione dell'articolo." }),
    /* @__PURE__ */ jsx(
      ArticleForm,
      {
        form,
        categories,
        categoryPicker,
        coverPreview,
        thumbPreview,
        existingCoverUrl: coverPreview ? null : existingCoverUrl,
        existingThumbUrl: thumbPreview ? null : existingThumbUrl,
        idPrefix: "edit",
        submitLabel: "Aggiorna",
        onSubmit,
        onCancel: onClose
      }
    )
  ] }) });
}
function useCategoryPicker(form, fieldName = "category_ids") {
  const [categoryToAdd, setCategoryToAdd] = useState("");
  const add = () => {
    if (!categoryToAdd) {
      return;
    }
    const current = Array.isArray(form.data[fieldName]) ? form.data[fieldName] : [];
    if (!current.includes(categoryToAdd)) {
      form.setData(fieldName, [...current, categoryToAdd]);
    }
  };
  const remove = (categoryId) => {
    const current = Array.isArray(form.data[fieldName]) ? form.data[fieldName] : [];
    form.setData(
      fieldName,
      current.filter((id) => id !== categoryId)
    );
  };
  const reset = () => setCategoryToAdd("");
  return {
    categoryToAdd,
    setCategoryToAdd,
    add,
    remove,
    reset
  };
}
function useFilePreview(file) {
  const [preview, setPreview] = useState(null);
  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return preview;
}
function usePostsFilters(initialFilters = {}, sort = { field: "id", direction: "desc" }) {
  const [tableFilters, setTableFilters] = useState(() => filtersFromProps(initialFilters));
  const searchDebounceRef = useRef(null);
  const applyFilters = (nextFilters = tableFilters, sortField = sort.field, sortDirection = sort.direction) => {
    router.get(
      route("admin.posts.index"),
      {
        ...nextFilters,
        sort: sortField,
        direction: sortDirection
      },
      {
        preserveState: true,
        preserveScroll: true,
        replace: true
      }
    );
  };
  const updateFilters = (partial, options = { debounce: false }) => {
    const next = {
      ...tableFilters,
      ...partial
    };
    setTableFilters(next);
    if (options.debounce) {
      if (searchDebounceRef.current) {
        clearTimeout(searchDebounceRef.current);
      }
      searchDebounceRef.current = setTimeout(() => {
        applyFilters(next);
      }, 350);
      return;
    }
    applyFilters(next);
  };
  const resetFilters = () => {
    const reset = { ...DEFAULT_POST_FILTERS };
    setTableFilters(reset);
    applyFilters(reset, "id", "desc");
  };
  const toggleSort = (field) => {
    const nextDirection = sort.field === field && sort.direction === "asc" ? "desc" : "asc";
    applyFilters(tableFilters, field, nextDirection);
  };
  const sortLabel = (field) => {
    if (sort.field !== field) {
      return "";
    }
    return sort.direction === "asc" ? " ↑" : " ↓";
  };
  useEffect(() => {
    return () => {
      if (searchDebounceRef.current) {
        clearTimeout(searchDebounceRef.current);
      }
    };
  }, []);
  return {
    tableFilters,
    updateFilters,
    resetFilters,
    toggleSort,
    sortLabel
  };
}
function Posts({
  auth,
  articles = { data: [], links: [] },
  filters = {},
  sort = { field: "id", direction: "desc" },
  categories = []
}) {
  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editingArticle, setEditingArticle] = useState(null);
  const [imageTime, setImageTime] = useState(Date.now());
  const createForm = useForm(emptyCreateForm());
  const editForm = useForm(emptyEditForm());
  const createCategoryPicker = useCategoryPicker(createForm);
  const editCategoryPicker = useCategoryPicker(editForm);
  const createCoverPreview = useFilePreview(createForm.data.cover);
  const createThumbPreview = useFilePreview(createForm.data.thumb);
  const editCoverPreview = useFilePreview(editForm.data.cover);
  const editThumbPreview = useFilePreview(editForm.data.thumb);
  const { tableFilters, updateFilters, resetFilters, toggleSort, sortLabel } = usePostsFilters(filters, sort);
  const articleRows = useMemo(() => articles?.data || [], [articles]);
  const paginationLinks = useMemo(() => articles?.links || [], [articles]);
  const openEdit = (article) => {
    setEditingId(article.id);
    setEditingArticle(article);
    editCategoryPicker.reset();
    setImageTime(Date.now());
    editForm.setData(articleToEditFormData(article));
    setShowEdit(true);
  };
  const handleDelete = (article) => {
    if (!confirm(`Eliminare l'articolo "${article.title}"?`)) {
      return;
    }
    editForm.delete(route("admin.posts.destroy", article.id), {
      preserveScroll: true
    });
  };
  const openCreate = () => {
    createCategoryPicker.reset();
    setShowCreate(true);
  };
  const handleCreateSubmit = (event) => {
    event.preventDefault();
    createForm.post(route("admin.posts.store"), {
      forceFormData: true,
      preserveScroll: true,
      onSuccess: () => {
        setShowCreate(false);
        createForm.reset();
        createCategoryPicker.reset();
      }
    });
  };
  const handleEditSubmit = (event) => {
    event.preventDefault();
    if (!editingId) {
      return;
    }
    editForm.post(route("admin.posts.update", editingId), {
      forceFormData: true,
      preserveScroll: true,
      onSuccess: () => {
        setShowEdit(false);
        setEditingId(null);
        setEditingArticle(null);
        editCategoryPicker.reset();
      }
    });
  };
  return /* @__PURE__ */ jsxs(
    Authenticated,
    {
      user: auth.user,
      header: /* @__PURE__ */ jsx("h2", { className: "text-xl font-serif font-semibold leading-tight text-white", children: "Gestione Articoli" }),
      children: [
        /* @__PURE__ */ jsx(Head, { title: "Articoli" }),
        /* @__PURE__ */ jsx("div", { className: "py-6", children: /* @__PURE__ */ jsx(
          PostsManagementCard,
          {
            articles: articleRows,
            paginationLinks,
            categories,
            filters: tableFilters,
            onFilterChange: updateFilters,
            onFilterReset: resetFilters,
            onToggleSort: toggleSort,
            sortLabel,
            onCreateClick: openCreate,
            onEdit: openEdit,
            onDelete: handleDelete
          }
        ) }),
        /* @__PURE__ */ jsx(
          CreateArticleModal,
          {
            show: showCreate,
            onClose: () => setShowCreate(false),
            form: createForm,
            categories,
            categoryPicker: createCategoryPicker,
            coverPreview: createCoverPreview,
            thumbPreview: createThumbPreview,
            onSubmit: handleCreateSubmit
          }
        ),
        /* @__PURE__ */ jsx(
          EditArticleModal,
          {
            show: showEdit,
            onClose: () => setShowEdit(false),
            form: editForm,
            article: editingArticle,
            categories,
            categoryPicker: editCategoryPicker,
            coverPreview: editCoverPreview,
            thumbPreview: editThumbPreview,
            imageTime,
            onSubmit: handleEditSubmit
          }
        )
      ]
    }
  );
}
export {
  Posts as default
};
