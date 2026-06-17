import InputError from "@/Components/InputError";
import { Upload } from "lucide-react";

export default function ArticleImageField({
    label,
    fileName,
    previewUrl,
    existingUrl,
    error,
    onChange,
}) {
    const showPreview = previewUrl || existingUrl;

    return (
        <div className="flex flex-col space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">{label}</span>
            
            <label className="group cursor-pointer rounded-xl border border-dashed border-[#1C2333] bg-[#111622]/40 p-4 text-sm text-slate-300 transition hover:border-indigo-500/30 hover:bg-[#111622]/80 flex flex-col justify-center min-h-[110px]">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-[#0E1116] border border-[#1C2333] rounded-lg text-slate-400 group-hover:text-indigo-400 transition">
                            <Upload className="h-4 w-4" />
                        </div>
                        <div className="text-left">
                            <div className="font-semibold text-slate-200 group-hover:text-white transition">
                                {fileName || "Scegli un file..."}
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5">JPG, PNG, WEBP, GIF</p>
                        </div>
                    </div>
                    <span className="rounded-md border border-[#1C2333] bg-[#0E1116] px-3 py-1.5 text-xs font-semibold text-slate-300 transition group-hover:border-indigo-500/30 group-hover:text-white">
                        Sfoglia
                    </span>
                </div>
                
                {showPreview && (
                    <div className="mt-4 overflow-hidden rounded-lg border border-[#1C2333] bg-[#0E1116] relative group/preview">
                        <img
                            src={previewUrl || existingUrl}
                            alt={`Preview ${label.toLowerCase()}`}
                            className="h-32 w-full object-cover"
                        />
                    </div>
                )}
                
                <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={onChange}
                />
            </label>
            <InputError message={error} className="mt-1" />
        </div>
    );
}
