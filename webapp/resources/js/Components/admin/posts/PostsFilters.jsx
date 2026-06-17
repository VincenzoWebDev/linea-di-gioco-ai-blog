export default function PostsFilters({
    filters,
    categories = [],
    onChange,
    onReset,
}) {
    const inputStyle = "w-full rounded-md border border-[#1C2333] bg-[#0E1116] text-white px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500 placeholder-slate-500 transition duration-150";
    const buttonStyle = "rounded-md border border-[#1C2333] bg-[#111622] hover:bg-[#1C2333] text-slate-300 hover:text-white px-4 py-2 text-sm font-semibold transition duration-150";

    return (
        <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6 bg-[#111622]/50 p-4 rounded-xl border border-[#1C2333]/50">
            <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Cerca</label>
                <input
                    className={inputStyle}
                    placeholder="Titolo, slug, ID..."
                    value={filters.q}
                    onChange={(e) => onChange({ q: e.target.value }, { debounce: true })}
                />
            </div>
            
            <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Stato</label>
                <select
                    className={inputStyle}
                    value={filters.status}
                    onChange={(e) => onChange({ status: e.target.value })}
                >
                    <option value="" className="bg-[#0E1116]">Tutti gli stati</option>
                    <option value="draft" className="bg-[#0E1116]">Draft</option>
                    <option value="review" className="bg-[#0E1116]">Review</option>
                    <option value="published" className="bg-[#0E1116]">Published</option>
                </select>
            </div>

            <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Creatore</label>
                <select
                    className={inputStyle}
                    value={filters.created_by}
                    onChange={(e) => onChange({ created_by: e.target.value })}
                >
                    <option value="" className="bg-[#0E1116]">Tutti i creatori</option>
                    <option value="admin" className="bg-[#0E1116]">Admin (Umano)</option>
                    <option value="ai" className="bg-[#0E1116]">AI Pipeline</option>
                </select>
            </div>

            <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Pubblicazione</label>
                <select
                    className={inputStyle}
                    value={filters.publication}
                    onChange={(e) => onChange({ publication: e.target.value })}
                >
                    <option value="" className="bg-[#0E1116]">Tutte le opzioni</option>
                    <option value="published" className="bg-[#0E1116]">Pubblicati</option>
                    <option value="unpublished" className="bg-[#0E1116]">Non pubblicati</option>
                </select>
            </div>

            <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Categoria</label>
                <select
                    className={inputStyle}
                    value={filters.category_ids || ""}
                    onChange={(e) => onChange({ category_ids: e.target.value })}
                >
                    <option value="" className="bg-[#0E1116]">Tutte le categorie</option>
                    {categories.map((category) => (
                        <option key={category.id} value={String(category.id)} className="bg-[#0E1116]">
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Per Pagina</label>
                <select
                    className={inputStyle}
                    value={filters.per_page}
                    onChange={(e) => onChange({ per_page: e.target.value })}
                >
                    <option value="10" className="bg-[#0E1116]">10 per pagina</option>
                    <option value="15" className="bg-[#0E1116]">15 per pagina</option>
                    <option value="25" className="bg-[#0E1116]">25 per pagina</option>
                    <option value="50" className="bg-[#0E1116]">50 per pagina</option>
                </select>
            </div>

            <div className="flex items-end justify-end sm:col-span-2 lg:col-span-6 pt-2">
                <button
                    type="button"
                    onClick={onReset}
                    className={buttonStyle}
                >
                    Reset Filtri
                </button>
            </div>
        </div>
    );
}
