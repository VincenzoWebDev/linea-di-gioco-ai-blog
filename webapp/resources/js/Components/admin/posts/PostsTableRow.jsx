import { Pencil, Trash2 } from "lucide-react";
import { STATUS_STYLES } from "@/lib/admin/posts";
import { formatDateSlash } from "@/lib/blog/formatters";

export default function PostsTableRow({ article, onEdit, onDelete }) {
    return (
        <tr className="hover:bg-[#1C2333]/20 transition duration-150 text-slate-300">
            <td className="py-4 px-6 font-mono text-xs text-slate-500">{article.id}</td>
            <td className="py-4 px-6">
                <div className="font-semibold text-white leading-snug">{article.title}</div>
                <div className="text-xs font-mono text-slate-500 mt-0.5">{article.slug}</div>
            </td>
            <td className="py-4 px-6 text-slate-400 font-medium">
                {Array.isArray(article.categories) && article.categories.length > 0
                    ? article.categories.map((category) => category.name).join(", ")
                    : "-"}
            </td>
            <td className="py-4 px-6">
                <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider ${
                        STATUS_STYLES[article.status] || STATUS_STYLES.draft
                    }`}
                >
                    {article.status}
                </span>
            </td>
            <td className="py-4 px-6 text-slate-400 font-mono text-xs">
                {formatDateSlash(article.published_at) || "-"}
            </td>
            <td className="py-4 px-6 text-slate-500 font-mono text-xs">
                {formatDateSlash(article.created_at)}
            </td>
            <td className="py-4 px-6">
                <div className="flex items-center justify-end gap-2">
                    <button
                        type="button"
                        onClick={() => onEdit(article)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#1C2333] bg-[#111622] text-slate-300 hover:text-white hover:bg-[#1C2333] transition"
                        aria-label="Modifica"
                    >
                        <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                        type="button"
                        onClick={() => onDelete(article)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-rose-500/20 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 hover:text-rose-300 transition"
                        aria-label="Elimina"
                    >
                        <Trash2 className="h-3.5 w-3.5" />
                    </button>
                </div>
            </td>
        </tr>
    );
}
