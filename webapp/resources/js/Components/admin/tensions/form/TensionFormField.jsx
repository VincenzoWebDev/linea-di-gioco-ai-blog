import InputError from "@/Components/InputError";

export default function TensionFormField({ label, error, children }) {
    return (
        <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">{label}</label>
            {children}
            <InputError message={error} className="mt-1" />
        </div>
    );
}
