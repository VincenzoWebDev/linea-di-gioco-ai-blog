import InputError from "@/Components/InputError";
import ArticleCategoryField from "@/Components/admin/posts/form/ArticleCategoryField";
import ArticleImageField from "@/Components/admin/posts/form/ArticleImageField";

export default function ArticleForm({
    form,
    categories = [],
    categoryPicker,
    coverPreview,
    thumbPreview,
    existingCoverUrl,
    existingThumbUrl,
    idPrefix = "article",
    submitLabel,
    onSubmit,
    onCancel,
}) {
    const labelStyle = "text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5";
    const inputStyle = "w-full rounded-md border border-[#1C2333] bg-[#0E1116] text-white px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500 placeholder-slate-500 transition duration-150";

    return (
        <form onSubmit={onSubmit} className="mt-6 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                    <label className={labelStyle}>Titolo</label>
                    <input
                        className={inputStyle}
                        value={form.data.title}
                        onChange={(e) => form.setData("title", e.target.value)}
                        placeholder="Inserisci il titolo dell'articolo..."
                        required
                    />
                    <InputError message={form.errors.title} className="mt-1" />
                </div>
                <div className="space-y-1">
                    <label className={labelStyle}>Slug (auto-generato)</label>
                    <input
                        className={inputStyle}
                        value={form.data.slug}
                        onChange={(e) => form.setData("slug", e.target.value)}
                        placeholder="es. titolo-articolo"
                    />
                    <InputError message={form.errors.slug} className="mt-1" />
                </div>
            </div>
            
            <div className="space-y-1">
                <label className={labelStyle}>Sommario / Riassunto Breve</label>
                <textarea
                    className={inputStyle}
                    rows="3"
                    value={form.data.summary}
                    onChange={(e) => form.setData("summary", e.target.value)}
                    placeholder="Riassunto visualizzato nell'anteprima..."
                />
                <InputError message={form.errors.summary} className="mt-1" />
            </div>
            
            <div className="space-y-1">
                <label className={labelStyle}>Contenuto dell'articolo (Markdown / HTML)</label>
                <textarea
                    className={`${inputStyle} font-sans leading-relaxed`}
                    rows="8"
                    value={form.data.content}
                    onChange={(e) => form.setData("content", e.target.value)}
                    placeholder="Scrivi il corpo principale dell'articolo..."
                />
                <InputError message={form.errors.content} className="mt-1" />
            </div>
            
            <div className="grid gap-4 sm:grid-cols-3">
                <ArticleCategoryField
                    form={form}
                    categories={categories}
                    categoryToAdd={categoryPicker.categoryToAdd}
                    onCategoryToAddChange={categoryPicker.setCategoryToAdd}
                    onAdd={categoryPicker.add}
                    onRemove={categoryPicker.remove}
                    idPrefix={idPrefix}
                />
                <div className="space-y-1">
                    <label className={labelStyle}>Stato di Pubblicazione</label>
                    <select
                        className={inputStyle}
                        value={form.data.status}
                        onChange={(e) => form.setData("status", e.target.value)}
                    >
                        <option value="draft" className="bg-[#0E1116]">Draft (Bozza)</option>
                        <option value="review" className="bg-[#0E1116]">Review (In Revisione)</option>
                        <option value="published" className="bg-[#0E1116]">Published (Pubblicato)</option>
                    </select>
                    <InputError message={form.errors.status} className="mt-1" />
                </div>
                <div className="space-y-1">
                    <label className={labelStyle}>Data di Pubblicazione</label>
                    <input
                        type="date"
                        className={inputStyle}
                        value={form.data.published_at}
                        onChange={(e) => form.setData("published_at", e.target.value)}
                    />
                    <InputError message={form.errors.published_at} className="mt-1" />
                </div>
            </div>
            
            <div className="grid gap-4 sm:grid-cols-2">
                <ArticleImageField
                    label="Copertina Principale (Cover)"
                    fileName={form.data.cover?.name}
                    previewUrl={coverPreview}
                    existingUrl={existingCoverUrl}
                    error={form.errors.cover}
                    onChange={(e) => form.setData("cover", e.target.files[0])}
                />
                <ArticleImageField
                    label="Anteprima (Thumbnail)"
                    fileName={form.data.thumb?.name}
                    previewUrl={thumbPreview}
                    existingUrl={existingThumbUrl}
                    error={form.errors.thumb}
                    onChange={(e) => form.setData("thumb", e.target.files[0])}
                />
            </div>
            
            <div className="flex justify-end gap-3 pt-4 border-t border-[#1C2333] mt-6">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-md border border-[#1C2333] bg-[#111622] hover:bg-[#1C2333] px-4 py-2.5 text-sm font-semibold text-slate-300 hover:text-white transition duration-150"
                >
                    Annulla
                </button>
                <button
                    type="submit"
                    disabled={form.processing}
                    className="rounded-md bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-150 disabled:opacity-50"
                >
                    {form.processing ? "Salvataggio..." : submitLabel}
                </button>
            </div>
        </form>
    );
}
