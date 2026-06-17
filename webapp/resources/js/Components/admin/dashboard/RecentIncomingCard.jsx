import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/Components/ui/card";
import { Rss, ArrowUpRight } from "lucide-react";

export default function RecentIncomingCard({ items = [] }) {
    const getStatusStyle = (status) => {
        const s = status.toLowerCase();
        if (s === "validated") return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
        if (s === "rejected") return "text-rose-400 bg-rose-500/10 border-rose-500/20";
        if (s === "sanitized") return "text-cyan-400 bg-cyan-500/10 border-cyan-500/20";
        if (s === "raw") return "text-slate-400 bg-slate-500/10 border-slate-500/20";
        return "text-indigo-400 bg-indigo-500/10 border-indigo-500/20";
    };

    return (
        <Card className="border-[#1C2333] bg-[#131823]">
            <CardHeader className="pb-4 border-b border-[#1C2333]/50">
                <CardTitle className="flex items-center gap-2 text-white">
                    <Rss className="h-5 w-5 text-indigo-400" />
                    Ultime Notizie Acquisite
                </CardTitle>
                <CardDescription>Stato reale degli ultimi 5 articoli caricati nel sistema</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-3">
                {items.length === 0 ? (
                    <p className="text-sm text-slate-400 text-center py-6">Nessuna notizia recente.</p>
                ) : (
                    items.map((item) => (
                        <div key={item.id} className="group rounded-xl border border-[#1C2333] bg-[#0E1116] p-3.5 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition duration-150">
                            <div className="flex items-start justify-between gap-3">
                                <p className="text-sm font-medium text-slate-200 leading-snug group-hover:text-white transition">
                                    {item.title}
                                </p>
                                <ArrowUpRight className="h-4 w-4 text-slate-600 shrink-0 group-hover:text-indigo-400 transition" />
                            </div>
                            <div className="mt-2.5 flex items-center justify-between text-xs font-mono">
                                <span className="text-slate-500 font-sans">{item.source || "Fonte sconosciuta"}</span>
                                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${getStatusStyle(item.status)}`}>
                                    {item.status}
                                </span>
                            </div>
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    );
}
