import { Pencil, Trash2, ArrowUp, ArrowDown, MoveRight } from "lucide-react";
import { TREND_LABELS } from "@/lib/admin/tensions";

export default function TensionsTableRow({ tension, onEdit, onDelete }) {
    const trend = TREND_LABELS[tension.trend_direction] || "Stabile";
    const regionLabel = tension.display_region_name || tension.region_name;

    const getRiskColor = (score) => {
        if (score >= 70) return "text-rose-400 bg-rose-500/10 border-rose-500/20";
        if (score >= 40) return "text-amber-400 bg-amber-500/10 border-amber-500/20";
        return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
    };

    const getTrendIcon = (direction) => {
        if (direction === "up") return <ArrowUp className="h-3 w-3 text-rose-400" />;
        if (direction === "down") return <ArrowDown className="h-3 w-3 text-emerald-400" />;
        return <MoveRight className="h-3 w-3 text-slate-400" />;
    };

    return (
        <tr className="hover:bg-[#1C2333]/20 transition duration-150 text-slate-300">
            <td className="py-4 px-6 font-semibold text-white">{regionLabel}</td>
            <td className="py-4 px-6">
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold font-mono border ${getRiskColor(tension.risk_score)}`}>
                    {tension.risk_score}
                </span>
            </td>
            <td className="py-4 px-6">
                <div className="flex items-center gap-1.5 text-sm font-medium text-slate-300">
                    {getTrendIcon(tension.trend_direction)}
                    {trend}
                </div>
            </td>
            <td className="py-4 px-6 text-slate-400 font-mono text-xs">{tension.status_label || "—"}</td>
            <td className="py-4 px-6">
                {tension.featured_article ? (
                    <div>
                        <p className="font-semibold text-slate-200 leading-snug">
                            {tension.featured_article.title}
                        </p>
                        <p className="text-[10px] font-mono text-slate-500 mt-1">
                            ID {tension.featured_article.id}
                            {tension.featured_article.status
                                ? ` • ${tension.featured_article.status.toUpperCase()}`
                                : ""}
                        </p>
                    </div>
                ) : (
                    <span className="text-slate-500">—</span>
                )}
            </td>
            <td className="py-4 px-6">
                <div className="flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={() => onEdit(tension)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#1C2333] bg-[#111622] text-slate-300 hover:text-white hover:bg-[#1C2333] transition"
                        aria-label="Modifica tensione"
                    >
                        <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                        type="button"
                        onClick={() => onDelete(tension)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-rose-500/20 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 hover:text-rose-300 transition"
                        aria-label="Elimina tensione"
                    >
                        <Trash2 className="h-3.5 w-3.5" />
                    </button>
                </div>
            </td>
        </tr>
    );
}
