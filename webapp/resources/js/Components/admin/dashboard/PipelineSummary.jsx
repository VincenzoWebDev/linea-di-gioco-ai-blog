import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/Components/ui/card";
import { Cpu, FileEdit } from "lucide-react";

export default function PipelineSummary({ pipeline = {}, content = {} }) {
    const pipelineItems = [
        { label: "Raw (Grezzi)", value: pipeline.status_breakdown?.raw ?? 0, color: "text-slate-400 border-slate-500/20 bg-slate-500/10" },
        { label: "Sanitized", value: pipeline.status_breakdown?.sanitized ?? 0, color: "text-cyan-400 border-cyan-500/20 bg-cyan-500/10" },
        { label: "Extracted", value: pipeline.status_breakdown?.extracted ?? 0, color: "text-purple-400 border-purple-500/20 bg-purple-500/10" },
        { label: "Validated", value: pipeline.status_breakdown?.validated ?? 0, color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10" },
        { label: "Rejected (Scartati)", value: pipeline.status_breakdown?.rejected ?? 0, color: "text-rose-400 border-rose-500/20 bg-rose-500/10" },
        { label: "Job in Coda", value: pipeline.pending_jobs ?? 0, color: "text-amber-400 border-amber-500/20 bg-amber-500/10" },
    ];

    const totalArticlesCount = (content.drafts ?? 0) + (content.review ?? 0) + (content.published ?? 0);

    return (
        <div className="grid gap-6 lg:grid-cols-3">
            {/* Pipeline Operativa */}
            <Card className="lg:col-span-2 border-[#1C2333] bg-[#131823]">
                <CardHeader className="pb-4 border-b border-[#1C2333]/50">
                    <CardTitle className="flex items-center gap-2 text-white">
                        <Cpu className="h-5 w-5 text-indigo-400" />
                        Pipeline Operativa AI
                    </CardTitle>
                    <CardDescription>
                        Stato attuale di acquisizione, sanitizzazione ed estrazione dati
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {pipelineItems.map((item) => (
                        <div key={item.label} className={`rounded-xl border p-4 transition-all hover:bg-slate-500/5 ${item.color}`}>
                            <p className="text-xs font-semibold uppercase tracking-wider opacity-80">{item.label}</p>
                            <p className="mt-2 text-3xl font-bold font-mono">{item.value}</p>
                        </div>
                    ))}
                </CardContent>
            </Card>

            {/* Stato Articoli */}
            <Card className="border-[#1C2333] bg-[#131823]">
                <CardHeader className="pb-4 border-b border-[#1C2333]/50">
                    <CardTitle className="flex items-center gap-2 text-white">
                        <FileEdit className="h-5 w-5 text-indigo-400" />
                        Stato Articoli
                    </CardTitle>
                    <CardDescription>Riepilogo e avanzamento della redazione</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-5">
                    {[
                        { label: "Bozze", value: content.drafts ?? 0, percentage: totalArticlesCount > 0 ? Math.round((content.drafts / totalArticlesCount) * 100) : 0, color: "bg-slate-500", textColor: "text-slate-300" },
                        { label: "In revisione", value: content.review ?? 0, percentage: totalArticlesCount > 0 ? Math.round((content.review / totalArticlesCount) * 100) : 0, color: "bg-amber-500", textColor: "text-amber-400" },
                        { label: "Pubblicati", value: content.published ?? 0, percentage: totalArticlesCount > 0 ? Math.round((content.published / totalArticlesCount) * 100) : 0, color: "bg-emerald-500", textColor: "text-emerald-400" },
                    ].map((item) => (
                        <div key={item.label} className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-400 font-medium">{item.label}</span>
                                <span className={`font-bold font-mono ${item.textColor}`}>{item.value} <span className="text-xs font-normal opacity-70">({item.percentage}%)</span></span>
                            </div>
                            {/* Barra di progresso orizzontale */}
                            <div className="h-1.5 w-full bg-[#1C2333] rounded-full overflow-hidden">
                                <div 
                                    className={`h-full ${item.color} rounded-full transition-all duration-500`}
                                    style={{ width: `${item.percentage}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}
