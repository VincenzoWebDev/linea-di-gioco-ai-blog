import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/Components/ui/card";
import { formatDateTime } from "@/lib/blog/formatters";
import { Globe2, AlertTriangle } from "lucide-react";

export default function TensionsCard({ tensions = {} }) {
    const items = tensions.top || [];
    const latestUpdate = tensions.latest_update
        ? formatDateTime(tensions.latest_update)
        : null;

    const getRiskColor = (score) => {
        if (score >= 70) return { bg: "bg-rose-500/10 border-rose-500/20 text-rose-400", dot: "bg-rose-500" };
        if (score >= 40) return { bg: "bg-amber-500/10 border-amber-500/20 text-amber-400", dot: "bg-amber-500" };
        return { bg: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400", dot: "bg-emerald-500" };
    };

    return (
        <Card className="border-[#1C2333] bg-[#131823]">
            <CardHeader className="pb-4 border-b border-[#1C2333]/50">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div className="space-y-1">
                        <CardTitle className="flex items-center gap-2 text-white">
                            <Globe2 className="h-5 w-5 text-indigo-400 animate-pulse" />
                            Tensioni Geopolitiche Attive
                        </CardTitle>
                        <CardDescription>Hotspot geopolitici monitorati ed evidenziati sull'header del blog</CardDescription>
                    </div>
                    {latestUpdate && (
                        <span className="text-[10px] font-mono font-semibold text-slate-500 self-start sm:self-center border border-[#1C2333] bg-[#0E1116] px-2.5 py-1 rounded-full">
                            LIVE UPDATE: {latestUpdate}
                        </span>
                    )}
                </div>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[#1C2333] bg-[#0E1116] p-4 text-center">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Scenari Totali</p>
                        <p className="mt-1 text-3xl font-bold font-mono text-white">
                            {tensions.total ?? 0}
                        </p>
                    </div>
                    <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 text-center">
                        <p className="text-xs font-semibold uppercase tracking-wider text-rose-400">Rischio Alto</p>
                        <p className="mt-1 text-3xl font-bold font-mono text-rose-400 flex items-center justify-center gap-1.5">
                            <AlertTriangle className="h-5 w-5 shrink-0" />
                            {tensions.high ?? 0}
                        </p>
                    </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {items.length === 0 ? (
                        <p className="text-sm text-slate-400 text-center py-4 col-span-full">Nessuna tensione attiva.</p>
                    ) : (
                        items.map((item) => {
                            const risk = getRiskColor(item.risk_score);
                            return (
                                <div
                                    key={`${item.region_key || item.region_name}-${item.updated_at}`}
                                    className="rounded-xl border border-[#1C2333] bg-[#0E1116] p-4 hover:border-indigo-500/25 transition duration-150 flex flex-col justify-between"
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <span className="font-semibold text-slate-200 text-sm leading-tight">
                                            {item.display_region_name || item.region_name}
                                        </span>
                                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold font-mono border ${risk.bg}`}>
                                            <span className={`h-1.5 w-1.5 rounded-full ${risk.dot}`} />
                                            {item.risk_score}
                                        </span>
                                    </div>
                                    <p className="mt-2 text-xs text-slate-400 border-t border-[#1C2333]/50 pt-2 font-mono">
                                        {item.status_label || "Stabile"}
                                    </p>
                                </div>
                            );
                        })
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
