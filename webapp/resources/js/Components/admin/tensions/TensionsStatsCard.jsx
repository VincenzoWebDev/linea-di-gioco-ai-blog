import { Card } from "@/Components/ui/card";

export default function TensionsStatsCard({ stats = {} }) {
    return (
        <Card className="p-6 border-[#1C2333] bg-[#131823]">
            <div className="grid gap-4 sm:grid-cols-3">
                <div className="bg-[#0E1116] p-4 rounded-xl border border-[#1C2333]/50">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Tensioni Totali</p>
                    <p className="text-2xl font-bold font-mono text-white mt-1">{stats.total ?? 0}</p>
                </div>
                <div className="bg-rose-500/10 p-4 rounded-xl border border-rose-500/20">
                    <p className="text-xs font-semibold uppercase tracking-wider text-rose-400">Rischio Alto (≥70)</p>
                    <p className="text-2xl font-bold font-mono text-rose-400 mt-1">{stats.high ?? 0}</p>
                </div>
                <div className="bg-amber-500/10 p-4 rounded-xl border border-amber-500/20">
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">Rischio Medio / Basso</p>
                    <p className="text-2xl font-bold font-mono text-amber-400 mt-1">{stats.avg ?? 0}</p>
                </div>
            </div>
        </Card>
    );
}
