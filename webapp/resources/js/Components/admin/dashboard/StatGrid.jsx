import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/Components/ui/card";
import { Newspaper, Activity, CheckCircle, Clock } from "lucide-react";

export default function StatGrid({ stats = [] }) {
    const getIcon = (title) => {
        const t = title.toLowerCase();
        if (t.includes("articolo")) return { Icon: Newspaper, color: "text-sky-400" };
        if (t.includes("news") || t.includes("acquisite")) return { Icon: Activity, color: "text-emerald-400" };
        if (t.includes("tasso") || t.includes("validazione")) return { Icon: CheckCircle, color: "text-indigo-400" };
        if (t.includes("job") || t.includes("coda")) return { Icon: Clock, color: "text-amber-400" };
        return { Icon: Activity, color: "text-indigo-400" };
    };

    return (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
                const { Icon, color } = getIcon(stat.title);
                return (
                    <Card key={stat.title} className="overflow-hidden border-[#1C2333] bg-[#131823]">
                        {/* Sottile gradiente orizzontale in cima a ogni card */}
                        <div
                            className={`h-[3px] w-full bg-gradient-to-r ${
                                stat.title.toLowerCase().includes("articolo") ? "from-sky-500 to-[#131823]" :
                                stat.title.toLowerCase().includes("news") ? "from-emerald-500 to-[#131823]" :
                                stat.title.toLowerCase().includes("tasso") ? "from-indigo-500 to-[#131823]" :
                                "from-amber-500 to-[#131823]"
                            }`}
                        />
                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <CardDescription className="text-slate-400 text-xs font-semibold uppercase tracking-wider">{stat.title}</CardDescription>
                                <Icon className={`h-4 w-4 ${color}`} />
                            </div>
                            <CardTitle className="text-3xl font-bold font-mono text-white mt-1">{stat.value}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex items-center justify-between pt-1">
                            <span className={`inline-flex items-center gap-1 text-xs font-mono font-semibold px-2 py-0.5 rounded-full ${
                                stat.title.toLowerCase().includes("articolo") ? "text-sky-400 bg-sky-500/10 border border-sky-500/20" :
                                stat.title.toLowerCase().includes("news") ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20" :
                                stat.title.toLowerCase().includes("tasso") ? "text-indigo-400 bg-indigo-500/10 border border-indigo-500/20" :
                                "text-amber-400 bg-amber-500/10 border border-amber-500/20"
                            }`}>
                                {stat.delta}
                            </span>
                            <span className="text-xs text-slate-400">{stat.note}</span>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
