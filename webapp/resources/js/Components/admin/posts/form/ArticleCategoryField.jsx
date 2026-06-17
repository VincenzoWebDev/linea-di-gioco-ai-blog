import InputError from "@/Components/InputError";

export default function ArticleCategoryField({
    form,
    categories = [],
    categoryToAdd,
    onCategoryToAddChange,
    onAdd,
    onRemove,
    idPrefix = "article",
}) {
    const selectedIds = form.data.category_ids || [];
    const labelStyle = "text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5";
    const inputStyle = "w-full rounded-md border border-[#1C2333] bg-[#0E1116] text-white px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500 transition duration-150";

    return (
        <div className="space-y-1">
            <label className={labelStyle}>Categorie Associate</label>
            <div className="flex items-center gap-2 mt-1.5">
                <select
                    className={inputStyle}
                    value={categoryToAdd}
                    onChange={(e) => onCategoryToAddChange(e.target.value)}
                >
                    <option value="" className="bg-[#0E1116]">Associa categoria...</option>
                    {categories.map((category) => (
                        <option key={category.id} value={String(category.id)} className="bg-[#0E1116]">
                            {category.name}
                        </option>
                    ))}
                </select>
                <button
                    type="button"
                    onClick={onAdd}
                    className="rounded-md border border-[#1C2333] bg-[#111622] hover:bg-[#1C2333] px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white transition duration-150 shrink-0 h-[38px]"
                >
                    Aggiungi
                </button>
            </div>
            
            {/* Lista di Badge Categorie Associate */}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
                {selectedIds.length === 0 ? (
                    <p className="text-xs text-slate-500 italic py-1">Nessuna categoria associata.</p>
                ) : (
                    selectedIds.map((categoryId) => {
                        const category = categories.find(
                            (item) => String(item.id) === String(categoryId)
                        );

                        return (
                            <button
                                type="button"
                                key={`${idPrefix}-cat-${categoryId}`}
                                onClick={() => onRemove(categoryId)}
                                className="group inline-flex items-center gap-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/10 text-indigo-400 px-3 py-1 text-xs hover:bg-rose-500/10 hover:text-rose-400 hover:border-rose-500/20 transition duration-150 shadow-sm"
                                title="Clicca per rimuovere"
                            >
                                <span>{category?.name || `ID ${categoryId}`}</span>
                                <span className="text-[10px] text-indigo-400/60 group-hover:text-rose-400">×</span>
                            </button>
                        );
                    })
                )}
            </div>
            <InputError message={form.errors.category_ids} className="mt-1" />
        </div>
    );
}
