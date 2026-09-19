import { jsx, jsxs } from "react/jsx-runtime";
import { useRef, useEffect, useState, useMemo } from "react";
import { A as Authenticated } from "./AuthenticatedLayout-DTDrBR2Y.mjs";
import { router, useForm, Head } from "@inertiajs/react";
import { C as Card, c as CardHeader, d as CardTitle, b as CardDescription, a as CardContent } from "./card-CC0R9nk3.mjs";
import { Pencil, Trash2, ArrowUp, ArrowDown, MoveRight, Plus, Search } from "lucide-react";
import { A as AdminPagination } from "./AdminPagination-CV67zCmE.mjs";
import { M as Modal } from "./Modal-C7pW1JIc.mjs";
import { I as InputError } from "./InputError-cRVTeK4i.mjs";
import "./ApplicationLogo-CQvrqD8g.mjs";
import "./SeoHead-Db0AKnQ7.mjs";
import "@headlessui/react";
function TensionsStatsCard({ stats = {} }) {
  return /* @__PURE__ */ jsx(Card, { className: "p-6 border-[#1C2333] bg-[#131823]", children: /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [
    /* @__PURE__ */ jsxs("div", { className: "bg-[#0E1116] p-4 rounded-xl border border-[#1C2333]/50", children: [
      /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-slate-400", children: "Tensioni Totali" }),
      /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold font-mono text-white mt-1", children: stats.total ?? 0 })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "bg-rose-500/10 p-4 rounded-xl border border-rose-500/20", children: [
      /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-rose-400", children: "Rischio Alto (≥70)" }),
      /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold font-mono text-rose-400 mt-1", children: stats.high ?? 0 })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "bg-amber-500/10 p-4 rounded-xl border border-amber-500/20", children: [
      /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-amber-400", children: "Rischio Medio / Basso" }),
      /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold font-mono text-amber-400 mt-1", children: stats.avg ?? 0 })
    ] })
  ] }) });
}
const TREND_LABELS = {
  rising: "In crescita",
  falling: "In calo",
  stable: "Stabile"
};
function emptyTensionForm() {
  return {
    region_name: "",
    display_region_name: "",
    risk_score: 50,
    trend_direction: "stable",
    status_label: "",
    featured_article_id: "",
    latitude: "",
    longitude: ""
  };
}
function emptyEditTensionForm() {
  return {
    _method: "put",
    ...emptyTensionForm()
  };
}
function tensionToEditFormData(item) {
  return {
    _method: "put",
    region_name: item.region_name || "",
    display_region_name: item.display_region_name || "",
    risk_score: item.risk_score || 50,
    trend_direction: item.trend_direction || "stable",
    status_label: item.status_label || "",
    featured_article_id: item.featured_article_id ? String(item.featured_article_id) : "",
    latitude: item.latitude ?? "",
    longitude: item.longitude ?? ""
  };
}
function articleOptionLabel(article) {
  const status = article.status ? ` (${article.status})` : "";
  return `${article.title}${status}`;
}
function TensionsTableRow({ tension, onEdit, onDelete }) {
  const trend = TREND_LABELS[tension.trend_direction] || "Stabile";
  const regionLabel = tension.display_region_name || tension.region_name;
  const getRiskColor = (score) => {
    if (score >= 70) return "text-rose-400 bg-rose-500/10 border-rose-500/20";
    if (score >= 40) return "text-amber-400 bg-amber-500/10 border-amber-500/20";
    return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
  };
  const getTrendIcon = (direction) => {
    if (direction === "up") return /* @__PURE__ */ jsx(ArrowUp, { className: "h-3 w-3 text-rose-400" });
    if (direction === "down") return /* @__PURE__ */ jsx(ArrowDown, { className: "h-3 w-3 text-emerald-400" });
    return /* @__PURE__ */ jsx(MoveRight, { className: "h-3 w-3 text-slate-400" });
  };
  return /* @__PURE__ */ jsxs("tr", { className: "hover:bg-[#1C2333]/20 transition duration-150 text-slate-300", children: [
    /* @__PURE__ */ jsx("td", { className: "py-4 px-6 font-semibold text-white", children: regionLabel }),
    /* @__PURE__ */ jsx("td", { className: "py-4 px-6", children: /* @__PURE__ */ jsx("span", { className: `inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold font-mono border ${getRiskColor(tension.risk_score)}`, children: tension.risk_score }) }),
    /* @__PURE__ */ jsx("td", { className: "py-4 px-6", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 text-sm font-medium text-slate-300", children: [
      getTrendIcon(tension.trend_direction),
      trend
    ] }) }),
    /* @__PURE__ */ jsx("td", { className: "py-4 px-6 text-slate-400 font-mono text-xs", children: tension.status_label || "—" }),
    /* @__PURE__ */ jsx("td", { className: "py-4 px-6", children: tension.featured_article ? /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("p", { className: "font-semibold text-slate-200 leading-snug", children: tension.featured_article.title }),
      /* @__PURE__ */ jsxs("p", { className: "text-[10px] font-mono text-slate-500 mt-1", children: [
        "ID ",
        tension.featured_article.id,
        tension.featured_article.status ? ` • ${tension.featured_article.status.toUpperCase()}` : ""
      ] })
    ] }) : /* @__PURE__ */ jsx("span", { className: "text-slate-500", children: "—" }) }),
    /* @__PURE__ */ jsx("td", { className: "py-4 px-6", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          onClick: () => onEdit(tension),
          className: "inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#1C2333] bg-[#111622] text-slate-300 hover:text-white hover:bg-[#1C2333] transition",
          "aria-label": "Modifica tensione",
          children: /* @__PURE__ */ jsx(Pencil, { className: "h-3.5 w-3.5" })
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          onClick: () => onDelete(tension),
          className: "inline-flex h-8 w-8 items-center justify-center rounded-md border border-rose-500/20 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 hover:text-rose-300 transition",
          "aria-label": "Elimina tensione",
          children: /* @__PURE__ */ jsx(Trash2, { className: "h-3.5 w-3.5" })
        }
      )
    ] }) })
  ] });
}
function TensionsTable({ tensions = [], onEdit, onDelete }) {
  return /* @__PURE__ */ jsx("div", { className: "overflow-x-auto rounded-xl border border-[#1C2333] bg-[#0E1116] mt-4", children: /* @__PURE__ */ jsxs("table", { className: "min-w-full text-sm divide-y divide-[#1C2333]", children: [
    /* @__PURE__ */ jsx("thead", { className: "bg-[#111622] text-slate-400 font-mono text-xs uppercase tracking-wider", children: /* @__PURE__ */ jsxs("tr", { className: "text-left", children: [
      /* @__PURE__ */ jsx("th", { className: "py-3 px-6 font-semibold", children: "Regione" }),
      /* @__PURE__ */ jsx("th", { className: "py-3 px-6 font-semibold", children: "Risk Score" }),
      /* @__PURE__ */ jsx("th", { className: "py-3 px-6 font-semibold", children: "Trend" }),
      /* @__PURE__ */ jsx("th", { className: "py-3 px-6 font-semibold", children: "Stato / Label" }),
      /* @__PURE__ */ jsx("th", { className: "py-3 px-6 font-semibold", children: "Articolo di Riferimento" }),
      /* @__PURE__ */ jsx("th", { className: "py-3 px-6 text-right font-semibold", children: "Azioni" })
    ] }) }),
    /* @__PURE__ */ jsxs("tbody", { className: "divide-y divide-[#1C2333]/50", children: [
      tensions.length === 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: "6", className: "py-8 text-center text-slate-400 font-medium", children: "Nessuna tensione monitorata al momento." }) }),
      tensions.map((tension) => /* @__PURE__ */ jsx(
        TensionsTableRow,
        {
          tension,
          onEdit,
          onDelete
        },
        tension.id
      ))
    ] })
  ] }) });
}
function TensionsManagementCard({
  tensions = [],
  paginationLinks = [],
  searchQuery = "",
  onSearchChange,
  onCreateClick,
  onEdit,
  onDelete
}) {
  return /* @__PURE__ */ jsxs(Card, { className: "border-[#1C2333] bg-[#131823]", children: [
    /* @__PURE__ */ jsxs(CardHeader, { className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#1C2333]/50 pb-6", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(CardTitle, { className: "text-white", children: "Gestione Tensioni" }),
        /* @__PURE__ */ jsx(CardDescription, { className: "text-slate-400", children: "Amministrazione dei focolai e hotspot geopolitici collegati ai report live." })
      ] }),
      /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          onClick: onCreateClick,
          className: "inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 active:bg-indigo-800 shadow-sm",
          children: [
            /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
            "Nuova Tensione"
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
            defaultValue: searchQuery,
            placeholder: "Cerca regione, stato o articolo...",
            className: "w-full rounded-md border border-[#1C2333] bg-[#0E1116] pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-indigo-500 transition duration-150",
            onChange: (e) => onSearchChange(e.target.value)
          },
          searchQuery
        )
      ] }) }),
      /* @__PURE__ */ jsx(TensionsTable, { tensions, onEdit, onDelete }),
      /* @__PURE__ */ jsx(AdminPagination, { links: paginationLinks })
    ] })
  ] });
}
function TensionFormField({ label, error, children }) {
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5", children: label }),
    children,
    /* @__PURE__ */ jsx(InputError, { message: error, className: "mt-1" })
  ] });
}
const inputClassName = "mt-1.5 w-full rounded-md border border-[#1C2333] bg-[#0E1116] text-white px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500 placeholder-slate-500 transition duration-150";
function TensionForm({
  form,
  articles = [],
  submitLabel = "Salva",
  onSubmit,
  onCancel
}) {
  return /* @__PURE__ */ jsxs(
    "form",
    {
      onSubmit: (event) => {
        event.preventDefault();
        onSubmit();
      },
      className: "mt-4 space-y-4",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsx(TensionFormField, { label: "Regione", error: form.errors.region_name, children: /* @__PURE__ */ jsx(
            "input",
            {
              className: inputClassName,
              value: form.data.region_name,
              onChange: (e) => form.setData("region_name", e.target.value),
              placeholder: "Es. USA, Iran, Cina"
            }
          ) }),
          /* @__PURE__ */ jsx(
            TensionFormField,
            {
              label: "Nome parlante",
              error: form.errors.display_region_name,
              children: /* @__PURE__ */ jsx(
                "input",
                {
                  className: inputClassName,
                  value: form.data.display_region_name,
                  onChange: (e) => form.setData("display_region_name", e.target.value),
                  placeholder: "Es. USA-Iran, Cina-Taiwan"
                }
              )
            }
          ),
          /* @__PURE__ */ jsx(TensionFormField, { label: "Risk score (1-100)", error: form.errors.risk_score, children: /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              min: "1",
              max: "100",
              className: inputClassName,
              value: form.data.risk_score,
              onChange: (e) => form.setData("risk_score", e.target.value),
              placeholder: "Es. 75"
            }
          ) }),
          /* @__PURE__ */ jsx(TensionFormField, { label: "Trend", error: form.errors.trend_direction, children: /* @__PURE__ */ jsxs(
            "select",
            {
              className: inputClassName,
              value: form.data.trend_direction,
              onChange: (e) => form.setData("trend_direction", e.target.value),
              children: [
                /* @__PURE__ */ jsx("option", { value: "stable", className: "bg-[#0E1116]", children: "Stabile" }),
                /* @__PURE__ */ jsx("option", { value: "rising", className: "bg-[#0E1116]", children: "In crescita" }),
                /* @__PURE__ */ jsx("option", { value: "falling", className: "bg-[#0E1116]", children: "In calo" })
              ]
            }
          ) }),
          /* @__PURE__ */ jsx(TensionFormField, { label: "Etichetta stato", error: form.errors.status_label, children: /* @__PURE__ */ jsx(
            "input",
            {
              className: inputClassName,
              value: form.data.status_label,
              onChange: (e) => form.setData("status_label", e.target.value),
              placeholder: "Es. Tensioni militari nel Mar Cinese"
            }
          ) }),
          /* @__PURE__ */ jsx(
            TensionFormField,
            {
              label: "Articolo di riferimento",
              error: form.errors.featured_article_id,
              children: /* @__PURE__ */ jsxs(
                "select",
                {
                  className: inputClassName,
                  value: form.data.featured_article_id,
                  onChange: (e) => form.setData("featured_article_id", e.target.value),
                  required: true,
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "", disabled: true, className: "bg-[#0E1116]", children: "Seleziona un articolo" }),
                    articles.map((article) => /* @__PURE__ */ jsx("option", { value: String(article.id), className: "bg-[#0E1116]", children: articleOptionLabel(article) }, article.id))
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ jsx(TensionFormField, { label: "Latitudine", error: form.errors.latitude, children: /* @__PURE__ */ jsx(
              "input",
              {
                className: inputClassName,
                value: form.data.latitude,
                onChange: (e) => form.setData("latitude", e.target.value),
                placeholder: "Lat"
              }
            ) }),
            /* @__PURE__ */ jsx(TensionFormField, { label: "Longitudine", error: form.errors.longitude, children: /* @__PURE__ */ jsx(
              "input",
              {
                className: inputClassName,
                value: form.data.longitude,
                onChange: (e) => form.setData("longitude", e.target.value),
                placeholder: "Lng"
              }
            ) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-3 pt-4 border-t border-[#1C2333]/50 mt-6", children: [
          onCancel && /* @__PURE__ */ jsx(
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
      ]
    }
  );
}
function CreateTensionModal({
  show,
  onClose,
  form,
  articles,
  onSubmit
}) {
  return /* @__PURE__ */ jsx(Modal, { show, onClose, maxWidth: "2xl", children: /* @__PURE__ */ jsxs("div", { className: "p-6", children: [
    /* @__PURE__ */ jsx("h3", { className: "text-lg font-serif font-semibold text-white border-b border-[#1C2333]/50 pb-3", children: "Nuova Tensione" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-slate-400", children: "Collega la tensione geopolitica a un articolo esistente per abilitare il tracciamento nell'osservatorio." }),
    /* @__PURE__ */ jsx(
      TensionForm,
      {
        form,
        articles,
        submitLabel: "Salva",
        onSubmit,
        onCancel: onClose
      }
    )
  ] }) });
}
function EditTensionModal({
  show,
  onClose,
  form,
  articles,
  onSubmit
}) {
  return /* @__PURE__ */ jsx(Modal, { show, onClose, maxWidth: "2xl", children: /* @__PURE__ */ jsxs("div", { className: "p-6", children: [
    /* @__PURE__ */ jsx("h3", { className: "text-lg font-serif font-semibold text-white border-b border-[#1C2333]/50 pb-3", children: "Modifica Tensione" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-slate-400", children: "Aggiorna i dati mostrati nella barra tensioni e nell'osservatorio geopolitico tattico." }),
    /* @__PURE__ */ jsx(
      TensionForm,
      {
        form,
        articles,
        submitLabel: "Aggiorna",
        onSubmit,
        onCancel: onClose
      }
    )
  ] }) });
}
function useTensionsSearch(initialQuery = "") {
  const debounceRef = useRef(null);
  const applySearch = (q) => {
    router.get(
      route("admin.tensions.index"),
      { q },
      { preserveState: true, preserveScroll: true, replace: true }
    );
  };
  const onSearchChange = (value) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    debounceRef.current = setTimeout(() => {
      applySearch(value);
    }, 350);
  };
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);
  return {
    initialQuery,
    onSearchChange
  };
}
function Tensions({
  auth,
  tensions = { data: [], links: [] },
  filters = {},
  articles = [],
  stats = {}
}) {
  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const createForm = useForm(emptyTensionForm());
  const editForm = useForm(emptyEditTensionForm());
  const rows = useMemo(() => tensions?.data || [], [tensions]);
  const paginationLinks = useMemo(() => tensions?.links || [], [tensions]);
  const { initialQuery, onSearchChange } = useTensionsSearch(filters.q || "");
  const openEdit = (item) => {
    setEditingId(item.id);
    editForm.setData(tensionToEditFormData(item));
    setShowEdit(true);
  };
  const handleDelete = (item) => {
    if (!confirm(`Eliminare la tensione "${item.display_region_name || item.region_name}"?`)) {
      return;
    }
    editForm.delete(route("admin.tensions.destroy", item.id), {
      preserveScroll: true
    });
  };
  const openCreate = () => {
    createForm.reset();
    createForm.clearErrors();
    setShowCreate(true);
  };
  const handleCreateSubmit = () => {
    createForm.post(route("admin.tensions.store"), {
      preserveScroll: true,
      onSuccess: () => {
        setShowCreate(false);
        createForm.reset();
      }
    });
  };
  const handleEditSubmit = () => {
    if (!editingId) {
      return;
    }
    editForm.post(route("admin.tensions.update", editingId), {
      preserveScroll: true,
      onSuccess: () => {
        setShowEdit(false);
        setEditingId(null);
      }
    });
  };
  return /* @__PURE__ */ jsxs(
    Authenticated,
    {
      user: auth.user,
      header: /* @__PURE__ */ jsx("h2", { className: "text-xl font-serif font-semibold leading-tight text-white", children: "Tensioni Geopolitiche" }),
      children: [
        /* @__PURE__ */ jsx(Head, { title: "Tensioni" }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsx(TensionsStatsCard, { stats }),
          /* @__PURE__ */ jsx(
            TensionsManagementCard,
            {
              tensions: rows,
              paginationLinks,
              searchQuery: initialQuery,
              onSearchChange,
              onCreateClick: openCreate,
              onEdit: openEdit,
              onDelete: handleDelete
            }
          )
        ] }),
        /* @__PURE__ */ jsx(
          CreateTensionModal,
          {
            show: showCreate,
            onClose: () => setShowCreate(false),
            form: createForm,
            articles,
            onSubmit: handleCreateSubmit
          }
        ),
        /* @__PURE__ */ jsx(
          EditTensionModal,
          {
            show: showEdit,
            onClose: () => setShowEdit(false),
            form: editForm,
            articles,
            onSubmit: handleEditSubmit
          }
        )
      ]
    }
  );
}
export {
  Tensions as default
};
