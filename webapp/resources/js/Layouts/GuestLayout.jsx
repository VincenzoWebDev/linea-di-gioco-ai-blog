import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link } from "@inertiajs/react";
import SeoHead from "@/Components/Seo/SeoHead";

export default function Guest({ children }) {
    return (
        <div className="min-h-screen flex flex-col sm:justify-center items-center pt-6 sm:pt-0 bg-[#0E1116] text-[#E5E7EB] relative overflow-hidden font-sans">
            <SeoHead robots="noindex,nofollow" />
            
            {/* Sfondi Glow Tattici simili al blog principale */}
            <div className="pointer-events-none absolute z-0 -top-40 right-0 h-[420px] w-[420px] rounded-full bg-[#1F3A5F]/30 blur-[120px]" />
            <div className="pointer-events-none absolute z-0 -bottom-48 left-10 h-[420px] w-[420px] rounded-full bg-[#9E2A2B]/20 blur-[140px]" />

            <div className="z-10 relative flex flex-col items-center">
                <Link href="/" className="flex flex-col items-center gap-3 group">
                    <div className="flex h-20 w-20 items-center justify-center p-1 bg-[#131823] border border-[#1C2333] rounded-2xl shadow-lg transition duration-300 group-hover:scale-105">
                        <ApplicationLogo className="h-16 w-16" />
                    </div>
                    <div className="text-center">
                        <h1 className="font-serif text-3xl text-white tracking-tight">Linea di gioco</h1>
                        <p className="text-xs uppercase tracking-[0.25em] text-indigo-400 font-mono mt-1">Control Center</p>
                    </div>
                </Link>
            </div>

            <div className="w-full sm:max-w-md mt-8 px-8 py-8 bg-[#131823]/90 border border-[#1C2333] shadow-[0_30px_60px_rgba(0,0,0,0.5)] overflow-hidden sm:rounded-2xl backdrop-blur-xl z-10 relative">
                {children}
            </div>
        </div>
    );
}
