import PostsTableRow from "@/Components/admin/posts/PostsTableRow";

export default function PostsTable({
    articles = [],
    onEdit,
    onDelete,
    onToggleSort,
    sortLabel,
}) {
    return (
        <div className="overflow-x-auto rounded-xl border border-[#1C2333] bg-[#0E1116] mt-6">
            <table className="min-w-full text-sm divide-y divide-[#1C2333]">
                <thead className="bg-[#111622] text-slate-400 font-mono text-xs uppercase tracking-wider">
                    <tr className="text-left">
                        <th className="py-3 px-6 font-semibold">
                            <button type="button" onClick={() => onToggleSort("id")} className="hover:text-white transition">
                                ID {sortLabel("id")}
                            </button>
                        </th>
                        <th className="py-3 px-6 font-semibold">
                            <button type="button" onClick={() => onToggleSort("title")} className="hover:text-white transition">
                                Titolo {sortLabel("title")}
                            </button>
                        </th>
                        <th className="py-3 px-6 font-semibold">Categorie</th>
                        <th className="py-3 px-6 font-semibold">
                            <button type="button" onClick={() => onToggleSort("status")} className="hover:text-white transition">
                                Stato {sortLabel("status")}
                            </button>
                        </th>
                        <th className="py-3 px-6 font-semibold">
                            <button
                                type="button"
                                onClick={() => onToggleSort("published_at")}
                                className="hover:text-white transition"
                            >
                                Pubblicazione {sortLabel("published_at")}
                            </button>
                        </th>
                        <th className="py-3 px-6 font-semibold">
                            <button type="button" onClick={() => onToggleSort("created_at")} className="hover:text-white transition">
                                Creato {sortLabel("created_at")}
                            </button>
                        </th>
                        <th className="py-3 px-6 text-right font-semibold">Azioni</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-[#1C2333]/50">
                    {articles.length === 0 && (
                        <tr>
                            <td className="py-8 text-center text-slate-400 font-medium" colSpan="7">
                                Nessun articolo presente.
                            </td>
                        </tr>
                    )}
                    {articles.map((article) => (
                        <PostsTableRow
                            key={article.id}
                            article={article}
                            onEdit={onEdit}
                            onDelete={onDelete}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
}
