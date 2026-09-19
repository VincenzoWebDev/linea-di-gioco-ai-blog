import { jsxs, jsx } from "react/jsx-runtime";
import { A as Authenticated } from "./AuthenticatedLayout-DTDrBR2Y.mjs";
import { Head } from "@inertiajs/react";
import { Radio, Shield, Newspaper, Activity, CheckCircle, Clock, Cpu, FileEdit, Server, Zap, Rss, ArrowUpRight, Globe2, AlertTriangle } from "lucide-react";
import { C as Card, c as CardHeader, b as CardDescription, d as CardTitle, a as CardContent } from "./card-CC0R9nk3.mjs";
import { useState } from "react";
import { ResponsiveContainer, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Line, BarChart, Bar, AreaChart, Area } from "recharts";
import { a as formatDateTime } from "./formatters-BAb3XZ2i.mjs";
import "./ApplicationLogo-CQvrqD8g.mjs";
import "./SeoHead-Db0AKnQ7.mjs";
import "@headlessui/react";
function DashboardHero({ overview = {} }) {
  return /* @__PURE__ */ jsxs("div", { className: "relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1F3A5F]/20 via-[#131823] to-[#0E1116] px-8 py-8 text-white border border-[#1C2333] shadow-lg", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-[linear-gradient(to_right,#1C2333_1px,transparent_1px),linear-gradient(to_bottom,#1C2333_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" }),
    /* @__PURE__ */ jsxs("div", { className: "relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium font-mono text-emerald-400 border border-emerald-500/20", children: [
            /* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" }),
            "INTELLIGENCE PIPELINE ONLINE"
          ] }),
          /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium font-mono text-indigo-400 border border-indigo-500/20", children: [
            /* @__PURE__ */ jsx(Radio, { className: "h-3 w-3 animate-pulse" }),
            "LIVE FEED"
          ] })
        ] }),
        /* @__PURE__ */ jsx("h3", { className: "text-2xl md:text-3xl font-serif font-semibold text-white", children: overview.headline || "Contenuti e pipeline sotto controllo." }),
        /* @__PURE__ */ jsx("p", { className: "max-w-3xl text-sm text-slate-400 leading-relaxed", children: overview.subheadline || "Monitoraggio reale del sistema editoriale e della pipeline AI." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex shrink-0 items-center justify-center h-16 w-16 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 self-start md:self-center", children: /* @__PURE__ */ jsx(Shield, { className: "h-8 w-8" }) })
    ] })
  ] });
}
function StatGrid({ stats = [] }) {
  const getIcon = (title) => {
    const t = title.toLowerCase();
    if (t.includes("articolo")) return { Icon: Newspaper, color: "text-sky-400" };
    if (t.includes("news") || t.includes("acquisite")) return { Icon: Activity, color: "text-emerald-400" };
    if (t.includes("tasso") || t.includes("validazione")) return { Icon: CheckCircle, color: "text-indigo-400" };
    if (t.includes("job") || t.includes("coda")) return { Icon: Clock, color: "text-amber-400" };
    return { Icon: Activity, color: "text-indigo-400" };
  };
  return /* @__PURE__ */ jsx("div", { className: "grid gap-6 sm:grid-cols-2 xl:grid-cols-4", children: stats.map((stat) => {
    const { Icon, color } = getIcon(stat.title);
    return /* @__PURE__ */ jsxs(Card, { className: "overflow-hidden border-[#1C2333] bg-[#131823]", children: [
      /* @__PURE__ */ jsx(
        "div",
        {
          className: `h-[3px] w-full bg-gradient-to-r ${stat.title.toLowerCase().includes("articolo") ? "from-sky-500 to-[#131823]" : stat.title.toLowerCase().includes("news") ? "from-emerald-500 to-[#131823]" : stat.title.toLowerCase().includes("tasso") ? "from-indigo-500 to-[#131823]" : "from-amber-500 to-[#131823]"}`
        }
      ),
      /* @__PURE__ */ jsxs(CardHeader, { className: "pb-2", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsx(CardDescription, { className: "text-slate-400 text-xs font-semibold uppercase tracking-wider", children: stat.title }),
          /* @__PURE__ */ jsx(Icon, { className: `h-4 w-4 ${color}` })
        ] }),
        /* @__PURE__ */ jsx(CardTitle, { className: "text-3xl font-bold font-mono text-white mt-1", children: stat.value })
      ] }),
      /* @__PURE__ */ jsxs(CardContent, { className: "flex items-center justify-between pt-1", children: [
        /* @__PURE__ */ jsx("span", { className: `inline-flex items-center gap-1 text-xs font-mono font-semibold px-2 py-0.5 rounded-full ${stat.title.toLowerCase().includes("articolo") ? "text-sky-400 bg-sky-500/10 border border-sky-500/20" : stat.title.toLowerCase().includes("news") ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20" : stat.title.toLowerCase().includes("tasso") ? "text-indigo-400 bg-indigo-500/10 border border-indigo-500/20" : "text-amber-400 bg-amber-500/10 border border-amber-500/20"}`, children: stat.delta }),
        /* @__PURE__ */ jsx("span", { className: "text-xs text-slate-400", children: stat.note })
      ] })
    ] }, stat.title);
  }) });
}
function DashboardCharts({ charts = {} }) {
  const [activeTab, setActiveTab] = useState("incoming");
  const daysLabel = ["6gg fa", "5gg fa", "4gg fa", "3gg fa", "l'altro ieri", "ieri", "oggi"];
  const incomingData = (charts?.incoming_week || []).map((val, idx) => ({
    name: daysLabel[idx] || `${7 - idx}gg fa`,
    "News Acquisite": val
  }));
  const agentData = (charts?.agent_runs || []).map((val, idx) => ({
    name: `Sett ${8 - idx}`,
    "Run Agenti": val
  }));
  const publishedData = (charts?.published_articles || []).map((val, idx) => ({
    name: `Sett ${8 - idx}`,
    "Articoli": val
  }));
  const config = {
    incoming: {
      title: "Trend di Acquisizione Notizie",
      description: "Conteggio giornaliero degli articoli e delle fonti acquisite negli ultimi 7 giorni",
      Icon: Activity,
      color: "#6366F1",
      // Indigo
      gradientId: "colorIncoming",
      data: incomingData,
      dataKey: "News Acquisite",
      renderChart: (data, color, gradId, key) => /* @__PURE__ */ jsxs(AreaChart, { data, margin: { top: 10, right: 10, left: -25, bottom: 0 }, children: [
        /* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", { id: gradId, x1: "0", y1: "0", x2: "0", y2: "1", children: [
          /* @__PURE__ */ jsx("stop", { offset: "5%", stopColor: color, stopOpacity: 0.2 }),
          /* @__PURE__ */ jsx("stop", { offset: "95%", stopColor: color, stopOpacity: 0 })
        ] }) }),
        /* @__PURE__ */ jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "#1E293B", opacity: 0.5, vertical: false }),
        /* @__PURE__ */ jsx(
          XAxis,
          {
            dataKey: "name",
            axisLine: false,
            tickLine: false,
            tick: { fill: "#94A3B8", fontSize: 11 }
          }
        ),
        /* @__PURE__ */ jsx(
          YAxis,
          {
            axisLine: false,
            tickLine: false,
            tick: { fill: "#94A3B8", fontSize: 11 }
          }
        ),
        /* @__PURE__ */ jsx(
          Tooltip,
          {
            content: ({ active, payload }) => {
              if (active && payload && payload.length) {
                return /* @__PURE__ */ jsxs("div", { className: "border border-[#1C2333] bg-[#0E1116] p-3 rounded-lg shadow-xl text-xs", children: [
                  /* @__PURE__ */ jsx("p", { className: "text-slate-400 font-medium mb-1", children: payload[0].payload.name }),
                  /* @__PURE__ */ jsxs("p", { className: "font-bold text-indigo-400", children: [
                    payload[0].value,
                    " notizie"
                  ] })
                ] });
              }
              return null;
            }
          }
        ),
        /* @__PURE__ */ jsx(
          Area,
          {
            type: "monotone",
            dataKey: key,
            stroke: color,
            strokeWidth: 2,
            fillOpacity: 1,
            fill: `url(#${gradId})`
          }
        )
      ] })
    },
    agents: {
      title: "Attività degli Agenti AI",
      description: "Analisi delle esecuzioni completate dai workflow AI nelle ultime 8 settimane",
      Icon: Cpu,
      color: "#A78BFA",
      // Violet/Purple
      data: agentData,
      dataKey: "Run Agenti",
      renderChart: (data, color, gradId, key) => /* @__PURE__ */ jsxs(BarChart, { data, margin: { top: 10, right: 10, left: -25, bottom: 0 }, children: [
        /* @__PURE__ */ jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "#1E293B", opacity: 0.5, vertical: false }),
        /* @__PURE__ */ jsx(
          XAxis,
          {
            dataKey: "name",
            axisLine: false,
            tickLine: false,
            tick: { fill: "#94A3B8", fontSize: 11 }
          }
        ),
        /* @__PURE__ */ jsx(
          YAxis,
          {
            axisLine: false,
            tickLine: false,
            tick: { fill: "#94A3B8", fontSize: 11 }
          }
        ),
        /* @__PURE__ */ jsx(
          Tooltip,
          {
            content: ({ active, payload }) => {
              if (active && payload && payload.length) {
                return /* @__PURE__ */ jsxs("div", { className: "border border-[#1C2333] bg-[#0E1116] p-3 rounded-lg shadow-xl text-xs", children: [
                  /* @__PURE__ */ jsx("p", { className: "text-slate-400 font-medium mb-1", children: payload[0].payload.name }),
                  /* @__PURE__ */ jsxs("p", { className: "font-bold text-[#A78BFA]", children: [
                    payload[0].value,
                    " run completati"
                  ] })
                ] });
              }
              return null;
            }
          }
        ),
        /* @__PURE__ */ jsx(
          Bar,
          {
            dataKey: key,
            fill: color,
            radius: [4, 4, 0, 0],
            maxBarSize: 45
          }
        )
      ] })
    },
    published: {
      title: "Articoli Pubblicati",
      description: "Volume cumulativo di report e dossier caricati e pubblicati sul blog (ultime 8 settimane)",
      Icon: Newspaper,
      color: "#10B981",
      // Emerald
      gradientId: "colorPublished",
      data: publishedData,
      dataKey: "Articoli",
      renderChart: (data, color, gradId, key) => /* @__PURE__ */ jsxs(LineChart, { data, margin: { top: 10, right: 10, left: -25, bottom: 0 }, children: [
        /* @__PURE__ */ jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "#1E293B", opacity: 0.5, vertical: false }),
        /* @__PURE__ */ jsx(
          XAxis,
          {
            dataKey: "name",
            axisLine: false,
            tickLine: false,
            tick: { fill: "#94A3B8", fontSize: 11 }
          }
        ),
        /* @__PURE__ */ jsx(
          YAxis,
          {
            axisLine: false,
            tickLine: false,
            tick: { fill: "#94A3B8", fontSize: 11 }
          }
        ),
        /* @__PURE__ */ jsx(
          Tooltip,
          {
            content: ({ active, payload }) => {
              if (active && payload && payload.length) {
                return /* @__PURE__ */ jsxs("div", { className: "border border-[#1C2333] bg-[#0E1116] p-3 rounded-lg shadow-xl text-xs", children: [
                  /* @__PURE__ */ jsx("p", { className: "text-slate-400 font-medium mb-1", children: payload[0].payload.name }),
                  /* @__PURE__ */ jsxs("p", { className: "font-bold text-emerald-400", children: [
                    payload[0].value,
                    " articoli pubblicati"
                  ] })
                ] });
              }
              return null;
            }
          }
        ),
        /* @__PURE__ */ jsx(
          Line,
          {
            type: "monotone",
            dataKey: key,
            stroke: color,
            strokeWidth: 2.5,
            dot: { r: 4, strokeWidth: 1.5, fill: "#131823" },
            activeDot: { r: 6 }
          }
        )
      ] })
    }
  };
  const current = config[activeTab];
  return /* @__PURE__ */ jsxs(Card, { className: "shadow-lg border-[#1C2333]", children: [
    /* @__PURE__ */ jsxs(CardHeader, { className: "flex flex-col md:flex-row md:items-center md:justify-between pb-4 border-b border-[#1C2333] gap-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxs(CardTitle, { className: "flex items-center gap-2 text-white", children: [
          /* @__PURE__ */ jsx(current.Icon, { className: "h-5 w-5", style: { color: current.color } }),
          current.title
        ] }),
        /* @__PURE__ */ jsx(CardDescription, { children: current.description })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex bg-[#111622] border border-[#1C2333] p-1 rounded-lg self-start md:self-center", children: [
        { id: "incoming", label: "Acquisizione" },
        { id: "agents", label: "Agenti AI" },
        { id: "published", label: "Pubblicazioni" }
      ].map((tab) => {
        const isActive = activeTab === tab.id;
        return /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `text-xs font-semibold px-3 py-1.5 rounded-md transition duration-150 ${isActive ? "bg-[#1C2333] text-white shadow-sm" : "text-slate-400 hover:text-white"}`,
            children: tab.label
          },
          tab.id
        );
      }) })
    ] }),
    /* @__PURE__ */ jsx(CardContent, { className: "pt-6", children: /* @__PURE__ */ jsx("div", { className: "h-[300px] w-full", children: /* @__PURE__ */ jsx(ResponsiveContainer, { width: "100%", height: "100%", children: current.renderChart(current.data, current.color, current.gradientId, current.dataKey) }) }) })
  ] });
}
function PipelineSummary({ pipeline = {}, content = {} }) {
  const pipelineItems = [
    { label: "Raw (Grezzi)", value: pipeline.status_breakdown?.raw ?? 0, color: "text-slate-400 border-slate-500/20 bg-slate-500/10" },
    { label: "Sanitized", value: pipeline.status_breakdown?.sanitized ?? 0, color: "text-cyan-400 border-cyan-500/20 bg-cyan-500/10" },
    { label: "Extracted", value: pipeline.status_breakdown?.extracted ?? 0, color: "text-purple-400 border-purple-500/20 bg-purple-500/10" },
    { label: "Validated", value: pipeline.status_breakdown?.validated ?? 0, color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10" },
    { label: "Rejected (Scartati)", value: pipeline.status_breakdown?.rejected ?? 0, color: "text-rose-400 border-rose-500/20 bg-rose-500/10" },
    { label: "Job in Coda", value: pipeline.pending_jobs ?? 0, color: "text-amber-400 border-amber-500/20 bg-amber-500/10" }
  ];
  const totalArticlesCount = (content.drafts ?? 0) + (content.review ?? 0) + (content.published ?? 0);
  return /* @__PURE__ */ jsxs("div", { className: "grid gap-6 lg:grid-cols-3", children: [
    /* @__PURE__ */ jsxs(Card, { className: "lg:col-span-2 border-[#1C2333] bg-[#131823]", children: [
      /* @__PURE__ */ jsxs(CardHeader, { className: "pb-4 border-b border-[#1C2333]/50", children: [
        /* @__PURE__ */ jsxs(CardTitle, { className: "flex items-center gap-2 text-white", children: [
          /* @__PURE__ */ jsx(Cpu, { className: "h-5 w-5 text-indigo-400" }),
          "Pipeline Operativa AI"
        ] }),
        /* @__PURE__ */ jsx(CardDescription, { children: "Stato attuale di acquisizione, sanitizzazione ed estrazione dati" })
      ] }),
      /* @__PURE__ */ jsx(CardContent, { className: "p-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: pipelineItems.map((item) => /* @__PURE__ */ jsxs("div", { className: `rounded-xl border p-4 transition-all hover:bg-slate-500/5 ${item.color}`, children: [
        /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-wider opacity-80", children: item.label }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-3xl font-bold font-mono", children: item.value })
      ] }, item.label)) })
    ] }),
    /* @__PURE__ */ jsxs(Card, { className: "border-[#1C2333] bg-[#131823]", children: [
      /* @__PURE__ */ jsxs(CardHeader, { className: "pb-4 border-b border-[#1C2333]/50", children: [
        /* @__PURE__ */ jsxs(CardTitle, { className: "flex items-center gap-2 text-white", children: [
          /* @__PURE__ */ jsx(FileEdit, { className: "h-5 w-5 text-indigo-400" }),
          "Stato Articoli"
        ] }),
        /* @__PURE__ */ jsx(CardDescription, { children: "Riepilogo e avanzamento della redazione" })
      ] }),
      /* @__PURE__ */ jsx(CardContent, { className: "p-6 space-y-5", children: [
        { label: "Bozze", value: content.drafts ?? 0, percentage: totalArticlesCount > 0 ? Math.round(content.drafts / totalArticlesCount * 100) : 0, color: "bg-slate-500", textColor: "text-slate-300" },
        { label: "In revisione", value: content.review ?? 0, percentage: totalArticlesCount > 0 ? Math.round(content.review / totalArticlesCount * 100) : 0, color: "bg-amber-500", textColor: "text-amber-400" },
        { label: "Pubblicati", value: content.published ?? 0, percentage: totalArticlesCount > 0 ? Math.round(content.published / totalArticlesCount * 100) : 0, color: "bg-emerald-500", textColor: "text-emerald-400" }
      ].map((item) => /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between text-sm", children: [
          /* @__PURE__ */ jsx("span", { className: "text-slate-400 font-medium", children: item.label }),
          /* @__PURE__ */ jsxs("span", { className: `font-bold font-mono ${item.textColor}`, children: [
            item.value,
            " ",
            /* @__PURE__ */ jsxs("span", { className: "text-xs font-normal opacity-70", children: [
              "(",
              item.percentage,
              "%)"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "h-1.5 w-full bg-[#1C2333] rounded-full overflow-hidden", children: /* @__PURE__ */ jsx(
          "div",
          {
            className: `h-full ${item.color} rounded-full transition-all duration-500`,
            style: { width: `${item.percentage}%` }
          }
        ) })
      ] }, item.label)) })
    ] })
  ] });
}
function QueueCard({ pendingByQueue = {} }) {
  const entries = Object.entries(pendingByQueue);
  return /* @__PURE__ */ jsxs(Card, { className: "border-[#1C2333] bg-[#131823]", children: [
    /* @__PURE__ */ jsxs(CardHeader, { className: "pb-4 border-b border-[#1C2333]/50", children: [
      /* @__PURE__ */ jsxs(CardTitle, { className: "flex items-center gap-2 text-white", children: [
        /* @__PURE__ */ jsx(Server, { className: "h-5 w-5 text-indigo-400" }),
        "Code Attive"
      ] }),
      /* @__PURE__ */ jsx(CardDescription, { children: "Job pendenti per coda di elaborazione Laravel" })
    ] }),
    /* @__PURE__ */ jsx(CardContent, { className: "p-6 space-y-3", children: entries.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center justify-center py-6 text-center", children: [
      /* @__PURE__ */ jsx(Zap, { className: "h-8 w-8 text-slate-600 mb-2" }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-400 font-medium", children: "Nessun job in coda." }),
      /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 mt-0.5", children: "Tutti i processi sono in pari." })
    ] }) : entries.map(([queue, total]) => /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between text-sm p-3 rounded-lg border border-[#1C2333] bg-[#0E1116] hover:bg-indigo-500/5 transition", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsx("span", { className: "h-2 w-2 rounded-full bg-indigo-400" }),
        /* @__PURE__ */ jsx("span", { className: "text-slate-300 font-mono", children: queue })
      ] }),
      /* @__PURE__ */ jsxs("span", { className: "font-bold font-mono text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-full", children: [
        total,
        " job"
      ] })
    ] }, queue)) })
  ] });
}
function RecentIncomingCard({ items = [] }) {
  const getStatusStyle = (status) => {
    const s = status.toLowerCase();
    if (s === "validated") return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
    if (s === "rejected") return "text-rose-400 bg-rose-500/10 border-rose-500/20";
    if (s === "sanitized") return "text-cyan-400 bg-cyan-500/10 border-cyan-500/20";
    if (s === "raw") return "text-slate-400 bg-slate-500/10 border-slate-500/20";
    return "text-indigo-400 bg-indigo-500/10 border-indigo-500/20";
  };
  return /* @__PURE__ */ jsxs(Card, { className: "border-[#1C2333] bg-[#131823]", children: [
    /* @__PURE__ */ jsxs(CardHeader, { className: "pb-4 border-b border-[#1C2333]/50", children: [
      /* @__PURE__ */ jsxs(CardTitle, { className: "flex items-center gap-2 text-white", children: [
        /* @__PURE__ */ jsx(Rss, { className: "h-5 w-5 text-indigo-400" }),
        "Ultime Notizie Acquisite"
      ] }),
      /* @__PURE__ */ jsx(CardDescription, { children: "Stato reale degli ultimi 5 articoli caricati nel sistema" })
    ] }),
    /* @__PURE__ */ jsx(CardContent, { className: "p-6 space-y-3", children: items.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-400 text-center py-6", children: "Nessuna notizia recente." }) : items.map((item) => /* @__PURE__ */ jsxs("div", { className: "group rounded-xl border border-[#1C2333] bg-[#0E1116] p-3.5 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition duration-150", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsx("p", { className: "text-sm font-medium text-slate-200 leading-snug group-hover:text-white transition", children: item.title }),
        /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4 text-slate-600 shrink-0 group-hover:text-indigo-400 transition" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-2.5 flex items-center justify-between text-xs font-mono", children: [
        /* @__PURE__ */ jsx("span", { className: "text-slate-500 font-sans", children: item.source || "Fonte sconosciuta" }),
        /* @__PURE__ */ jsx("span", { className: `inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${getStatusStyle(item.status)}`, children: item.status })
      ] })
    ] }, item.id)) })
  ] });
}
function TensionsCard({ tensions = {} }) {
  const items = tensions.top || [];
  const latestUpdate = tensions.latest_update ? formatDateTime(tensions.latest_update) : null;
  const getRiskColor = (score) => {
    if (score >= 70) return { bg: "bg-rose-500/10 border-rose-500/20 text-rose-400", dot: "bg-rose-500" };
    if (score >= 40) return { bg: "bg-amber-500/10 border-amber-500/20 text-amber-400", dot: "bg-amber-500" };
    return { bg: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400", dot: "bg-emerald-500" };
  };
  return /* @__PURE__ */ jsxs(Card, { className: "border-[#1C2333] bg-[#131823]", children: [
    /* @__PURE__ */ jsx(CardHeader, { className: "pb-4 border-b border-[#1C2333]/50", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxs(CardTitle, { className: "flex items-center gap-2 text-white", children: [
          /* @__PURE__ */ jsx(Globe2, { className: "h-5 w-5 text-indigo-400 animate-pulse" }),
          "Tensioni Geopolitiche Attive"
        ] }),
        /* @__PURE__ */ jsx(CardDescription, { children: "Hotspot geopolitici monitorati ed evidenziati sull'header del blog" })
      ] }),
      latestUpdate && /* @__PURE__ */ jsxs("span", { className: "text-[10px] font-mono font-semibold text-slate-500 self-start sm:self-center border border-[#1C2333] bg-[#0E1116] px-2.5 py-1 rounded-full", children: [
        "LIVE UPDATE: ",
        latestUpdate
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs(CardContent, { className: "p-6 space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl border border-[#1C2333] bg-[#0E1116] p-4 text-center", children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-slate-400", children: "Scenari Totali" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-3xl font-bold font-mono text-white", children: tensions.total ?? 0 })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 text-center", children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-rose-400", children: "Rischio Alto" }),
          /* @__PURE__ */ jsxs("p", { className: "mt-1 text-3xl font-bold font-mono text-rose-400 flex items-center justify-center gap-1.5", children: [
            /* @__PURE__ */ jsx(AlertTriangle, { className: "h-5 w-5 shrink-0" }),
            tensions.high ?? 0
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: items.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-400 text-center py-4 col-span-full", children: "Nessuna tensione attiva." }) : items.map((item) => {
        const risk = getRiskColor(item.risk_score);
        return /* @__PURE__ */ jsxs(
          "div",
          {
            className: "rounded-xl border border-[#1C2333] bg-[#0E1116] p-4 hover:border-indigo-500/25 transition duration-150 flex flex-col justify-between",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsx("span", { className: "font-semibold text-slate-200 text-sm leading-tight", children: item.display_region_name || item.region_name }),
                /* @__PURE__ */ jsxs("span", { className: `inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold font-mono border ${risk.bg}`, children: [
                  /* @__PURE__ */ jsx("span", { className: `h-1.5 w-1.5 rounded-full ${risk.dot}` }),
                  item.risk_score
                ] })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "mt-2 text-xs text-slate-400 border-t border-[#1C2333]/50 pt-2 font-mono", children: item.status_label || "Stabile" })
            ]
          },
          `${item.region_key || item.region_name}-${item.updated_at}`
        );
      }) })
    ] })
  ] });
}
function Dashboard({
  auth,
  stats = [],
  overview = {},
  charts = {},
  pipeline = {},
  content = {},
  tensions = {}
}) {
  return /* @__PURE__ */ jsxs(
    Authenticated,
    {
      user: auth.user,
      header: /* @__PURE__ */ jsx("h2", { className: "text-xl font-semibold leading-tight text-white font-serif", children: "Pannello di Controllo" }),
      children: [
        /* @__PURE__ */ jsx(Head, { title: "Control Panel - Dashboard" }),
        /* @__PURE__ */ jsxs("div", { className: "py-6 space-y-8", children: [
          /* @__PURE__ */ jsx(DashboardHero, { overview }),
          /* @__PURE__ */ jsx(StatGrid, { stats }),
          /* @__PURE__ */ jsx(DashboardCharts, { charts }),
          /* @__PURE__ */ jsx(PipelineSummary, { pipeline, content }),
          /* @__PURE__ */ jsxs("div", { className: "grid gap-6 lg:grid-cols-2", children: [
            /* @__PURE__ */ jsx(QueueCard, { pendingByQueue: pipeline.pending_by_queue }),
            /* @__PURE__ */ jsx(RecentIncomingCard, { items: pipeline.recent_incoming })
          ] }),
          /* @__PURE__ */ jsx(TensionsCard, { tensions })
        ] })
      ]
    }
  );
}
export {
  Dashboard as default
};
