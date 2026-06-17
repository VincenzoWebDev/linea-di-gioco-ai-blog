import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/Components/ui/card";
import { Server, Zap } from "lucide-react";

export default function QueueCard({ pendingByQueue = {} }) {
    const entries = Object.entries(pendingByQueue);

    return (
        <Card className="border-[#1C2333] bg-[#131823]">
            <CardHeader className="pb-4 border-b border-[#1C2333]/50">
                <CardTitle className="flex items-center gap-2 text-white">
                    <Server className="h-5 w-5 text-indigo-400" />
                    Code Attive
                </CardTitle>
                <CardDescription>Job pendenti per coda di elaborazione Laravel</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-3">
                {entries.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-6 text-center">
                        <Zap className="h-8 w-8 text-slate-600 mb-2" />
                        <p className="text-sm text-slate-400 font-medium">Nessun job in coda.</p>
                        <p className="text-xs text-slate-500 mt-0.5">Tutti i processi sono in pari.</p>
                    </div>
                ) : (
                    entries.map(([queue, total]) => (
                        <div key={queue} className="flex items-center justify-between text-sm p-3 rounded-lg border border-[#1C2333] bg-[#0E1116] hover:bg-indigo-500/5 transition">
                            <div className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-indigo-400" />
                                <span className="text-slate-300 font-mono">{queue}</span>
                            </div>
                            <span className="font-bold font-mono text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-full">
                                {total} job
                            </span>
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    );
}
