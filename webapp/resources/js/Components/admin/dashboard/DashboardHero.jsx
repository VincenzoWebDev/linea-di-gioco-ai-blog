import { Shield, Radio } from "lucide-react";

export default function DashboardHero({ overview = {} }) {
    return (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1F3A5F]/20 via-[#131823] to-[#0E1116] px-8 py-8 text-white border border-[#1C2333] shadow-lg">
            {/* Sottile effetto geometrico sullo sfondo */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1C2333_1px,transparent_1px),linear-gradient(to_bottom,#1C2333_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />
            
            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium font-mono text-emerald-400 border border-emerald-500/20">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            INTELLIGENCE PIPELINE ONLINE
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium font-mono text-indigo-400 border border-indigo-500/20">
                            <Radio className="h-3 w-3 animate-pulse" />
                            LIVE FEED
                        </span>
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-serif font-semibold text-white">
                        {overview.headline || "Contenuti e pipeline sotto controllo."}
                    </h3>
                    <p className="max-w-3xl text-sm text-slate-400 leading-relaxed">
                        {overview.subheadline ||
                            "Monitoraggio reale del sistema editoriale e della pipeline AI."}
                    </p>
                </div>
                
                <div className="flex shrink-0 items-center justify-center h-16 w-16 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 self-start md:self-center">
                    <Shield className="h-8 w-8" />
                </div>
            </div>
        </div>
    );
}
