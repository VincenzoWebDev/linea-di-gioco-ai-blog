import { Link } from "@inertiajs/react";

export default function AdminPagination({ links = [] }) {
    if (links.length <= 3) {
        return null;
    }

    return (
        <div className="mt-6 flex flex-wrap items-center justify-end gap-2">
            {links.map((link, idx) => {
                const label = link.label
                    .replace("&laquo;", "«")
                    .replace("&raquo;", "»");

                if (!link.url) {
                    return (
                        <span
                            key={`${idx}-${label}`}
                            className="rounded-md border border-[#1C2333] px-3 py-1.5 text-xs font-semibold text-slate-500 bg-[#111622]"
                        >
                            {label}
                        </span>
                    );
                }

                return (
                    <Link
                        key={`${idx}-${label}`}
                        href={link.url}
                        preserveScroll
                        preserveState
                        className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition ${
                            link.active
                                ? "border-indigo-500 bg-indigo-600 text-white shadow-sm"
                                : "border-[#1C2333] bg-[#111622] text-slate-300 hover:bg-[#1C2333] hover:text-white"
                        }`}
                    >
                        {label}
                    </Link>
                );
            })}
        </div>
    );
}
