import { useEffect, useMemo, useRef, useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router, useForm } from "@inertiajs/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/Components/ui/card";
import Modal from "@/Components/Modal";
import InputError from "@/Components/InputError";
import { Pencil, Plus, Trash2, Search, X } from "lucide-react";

export default function Categories({
    auth,
    categories = { data: [], links: [] },
    filters = {},
}) {
    const [showCreate, setShowCreate] = useState(false);
    const [showEdit, setShowEdit] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState(filters.q || "");
    const debounceRef = useRef(null);

    const rows = useMemo(() => categories?.data || [], [categories]);
    const links = useMemo(() => categories?.links || [], [categories]);

    const createForm = useForm({
        name: "",
        slug: "",
        description: "",
        is_active: true,
    });

    const editForm = useForm({
        _method: "put",
        name: "",
        slug: "",
        description: "",
        is_active: true,
    });

    const applySearch = (q) => {
        router.get(
            route("admin.categories.index"),
            { q },
            { preserveState: true, preserveScroll: true, replace: true }
        );
    };

    useEffect(() => {
        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, []);

    const handleSearchChange = (value) => {
        setSearch(value);
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }
        debounceRef.current = setTimeout(() => applySearch(value), 300);
    };

    const openEdit = (category) => {
        setEditingId(category.id);
        editForm.setData({
            _method: "put",
            name: category.name || "",
            slug: category.slug || "",
            description: category.description || "",
            is_active: Boolean(category.is_active),
        });
        setShowEdit(true);
    };

    const handleDelete = (category) => {
        if (!confirm(`Eliminare la categoria "${category.name}"?`)) {
            return;
        }
        router.delete(route("admin.categories.destroy", category.id), {
            preserveScroll: true,
            preserveState: true,
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-serif font-semibold text-xl text-white leading-tight">
                    Gestione Categorie
                </h2>
            }
        >
            <Head title="Gestione Categorie" />

            <div className="py-6">
                <Card className="border-[#1C2333] bg-[#131823]">
                    <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#1C2333]/50 pb-6">
                        <div>
                            <CardTitle className="text-white">Lista Categorie</CardTitle>
                            <CardDescription className="text-slate-400">Classificazione degli articoli geopolitici e dei flussi AI.</CardDescription>
                        </div>
                        <button
                            type="button"
                            onClick={() => setShowCreate(true)}
                            className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 active:bg-indigo-800 shadow-sm"
                        >
                            <Plus className="h-4 w-4" />
                            Nuova Categoria
                        </button>
                    </CardHeader>
                    <CardContent className="p-6">
                        
                        {/* Sezione Filtri / Ricerca */}
                        <div className="mb-6 max-w-md">
                            <div className="relative rounded-md shadow-sm">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                    <Search className="h-4 w-4 text-slate-500" />
                                </div>
                                <input
                                    type="text"
                                    className="w-full rounded-md border border-[#1C2333] bg-[#0E1116] pl-9 pr-8 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-indigo-500 transition duration-150"
                                    placeholder="Cerca categoria..."
                                    value={search}
                                    onChange={(e) => handleSearchChange(e.target.value)}
                                />
                                {search && (
                                    <button 
                                        type="button"
                                        onClick={() => handleSearchChange("")}
                                        className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500 hover:text-white"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Tabella Categorie */}
                        <div className="overflow-x-auto rounded-xl border border-[#1C2333] bg-[#0E1116]">
                            <table className="min-w-full text-sm divide-y divide-[#1C2333]">
                                <thead className="bg-[#111622] text-slate-400 font-mono text-xs uppercase tracking-wider">
                                    <tr>
                                        <th className="py-3 px-6 text-left font-semibold">ID</th>
                                        <th className="py-3 px-6 text-left font-semibold">Nome</th>
                                        <th className="py-3 px-6 text-left font-semibold">Slug</th>
                                        <th className="py-3 px-6 text-left font-semibold">Stato</th>
                                        <th className="py-3 px-6 text-right font-semibold">Azioni</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#1C2333]/50">
                                    {rows.length === 0 && (
                                        <tr>
                                            <td className="py-8 text-center text-slate-400 font-medium" colSpan="5">
                                                Nessuna categoria presente.
                                            </td>
                                        </tr>
                                    )}
                                    {rows.map((category) => (
                                        <tr key={category.id} className="hover:bg-[#1C2333]/20 transition duration-150 text-slate-300">
                                            <td className="py-4 px-6 font-mono text-xs text-slate-500">{category.id}</td>
                                            <td className="py-4 px-6 text-white font-semibold">{category.name}</td>
                                            <td className="py-4 px-6 font-mono text-xs text-indigo-400">{category.slug}</td>
                                            <td className="py-4 px-6">
                                                <span
                                                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold border uppercase tracking-wider ${
                                                        category.is_active
                                                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                                            : "bg-slate-500/10 text-slate-400 border-slate-500/20"
                                                    }`}
                                                >
                                                    <span className={`h-1.5 w-1.5 rounded-full mr-1.5 ${category.is_active ? "bg-emerald-500" : "bg-slate-500"}`} />
                                                    {category.is_active ? "Attiva" : "Disattiva"}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => openEdit(category)}
                                                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#1C2333] bg-[#111622] text-slate-300 hover:text-white hover:bg-[#1C2333] transition"
                                                        aria-label="Modifica"
                                                    >
                                                        <Pencil className="h-3.5 w-3.5" />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(category)}
                                                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-rose-500/20 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 hover:text-rose-300 transition"
                                                        aria-label="Elimina"
                                                    >
                                                        <Trash2 className="h-3.5 w-3.5" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Paginazione */}
                        {links.length > 3 && (
                            <div className="mt-6 flex flex-wrap items-center justify-end gap-2">
                                {links.map((link, idx) => {
                                    const label = link.label.replace("&laquo;", "«").replace("&raquo;", "»");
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
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Modal Creazione */}
            <Modal show={showCreate} onClose={() => setShowCreate(false)} maxWidth="lg">
                <div className="p-6">
                    <h3 className="text-lg font-serif font-semibold text-white border-b border-[#1C2333] pb-3">Nuova Categoria</h3>
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            createForm.post(route("admin.categories.store"), {
                                preserveScroll: true,
                                onSuccess: () => {
                                    setShowCreate(false);
                                    createForm.reset();
                                },
                            });
                        }}
                        className="mt-5 space-y-4"
                    >
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Nome</label>
                            <input
                                className="w-full rounded-md border border-[#1C2333] bg-[#0E1116] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:ring-indigo-500 placeholder-slate-500 transition"
                                value={createForm.data.name}
                                onChange={(e) => createForm.setData("name", e.target.value)}
                                placeholder="es. Politica Estera"
                                required
                            />
                            <InputError message={createForm.errors.name} className="mt-1" />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Slug (opzionale)</label>
                            <input
                                className="w-full rounded-md border border-[#1C2333] bg-[#0E1116] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:ring-indigo-500 placeholder-slate-500 transition"
                                value={createForm.data.slug}
                                onChange={(e) => createForm.setData("slug", e.target.value)}
                                placeholder="es. politica-estera"
                            />
                            <InputError message={createForm.errors.slug} className="mt-1" />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Descrizione</label>
                            <textarea
                                rows="3"
                                className="w-full rounded-md border border-[#1C2333] bg-[#0E1116] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:ring-indigo-500 placeholder-slate-500 transition"
                                value={createForm.data.description}
                                onChange={(e) => createForm.setData("description", e.target.value)}
                                placeholder="Fornisci una descrizione per questa categoria..."
                            />
                            <InputError message={createForm.errors.description} className="mt-1" />
                        </div>
                        <div className="pt-2">
                            <label className="inline-flex items-center gap-2.5 text-sm text-slate-300 hover:text-white cursor-pointer select-none">
                                <input
                                    type="checkbox"
                                    className="rounded border-[#1C2333] bg-[#0E1116] text-indigo-600 focus:ring-indigo-500 focus:ring-offset-[#131823]"
                                    checked={createForm.data.is_active}
                                    onChange={(e) => createForm.setData("is_active", e.target.checked)}
                                />
                                Categoria attiva
                            </label>
                        </div>
                        <div className="flex justify-end gap-3 pt-4 border-t border-[#1C2333] mt-6">
                            <button
                                type="button"
                                onClick={() => setShowCreate(false)}
                                className="rounded-md border border-[#1C2333] bg-[#111622] hover:bg-[#1C2333] px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white transition"
                            >
                                Annulla
                            </button>
                            <button
                                type="submit"
                                disabled={createForm.processing}
                                className="rounded-md bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 px-4 py-2 text-sm font-semibold text-white shadow-sm transition"
                            >
                                {createForm.processing ? "Salvataggio..." : "Salva"}
                            </button>
                        </div>
                    </form>
                </div>
            </Modal>

            {/* Modal Modifica */}
            <Modal show={showEdit} onClose={() => setShowEdit(false)} maxWidth="lg">
                <div className="p-6">
                    <h3 className="text-lg font-serif font-semibold text-white border-b border-[#1C2333] pb-3">Modifica Categoria</h3>
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            if (!editingId) {
                                return;
                            }
                            editForm.post(route("admin.categories.update", editingId), {
                                preserveScroll: true,
                                onSuccess: () => {
                                    setShowEdit(false);
                                    setEditingId(null);
                                },
                            });
                        }}
                        className="mt-5 space-y-4"
                    >
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Nome</label>
                            <input
                                className="w-full rounded-md border border-[#1C2333] bg-[#0E1116] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:ring-indigo-500 transition"
                                value={editForm.data.name}
                                onChange={(e) => editForm.setData("name", e.target.value)}
                                required
                            />
                            <InputError message={editForm.errors.name} className="mt-1" />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Slug</label>
                            <input
                                className="w-full rounded-md border border-[#1C2333] bg-[#0E1116] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:ring-indigo-500 transition"
                                value={editForm.data.slug}
                                onChange={(e) => editForm.setData("slug", e.target.value)}
                            />
                            <InputError message={editForm.errors.slug} className="mt-1" />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Descrizione</label>
                            <textarea
                                rows="3"
                                className="w-full rounded-md border border-[#1C2333] bg-[#0E1116] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:ring-indigo-500 transition"
                                value={editForm.data.description}
                                onChange={(e) => editForm.setData("description", e.target.value)}
                            />
                            <InputError message={editForm.errors.description} className="mt-1" />
                        </div>
                        <div className="pt-2">
                            <label className="inline-flex items-center gap-2.5 text-sm text-slate-300 hover:text-white cursor-pointer select-none">
                                <input
                                    type="checkbox"
                                    className="rounded border-[#1C2333] bg-[#0E1116] text-indigo-600 focus:ring-indigo-500 focus:ring-offset-[#131823]"
                                    checked={editForm.data.is_active}
                                    onChange={(e) => editForm.setData("is_active", e.target.checked)}
                                />
                                Categoria attiva
                            </label>
                        </div>
                        <div className="flex justify-end gap-3 pt-4 border-t border-[#1C2333] mt-6">
                            <button
                                type="button"
                                onClick={() => setShowEdit(false)}
                                className="rounded-md border border-[#1C2333] bg-[#111622] hover:bg-[#1C2333] px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white transition"
                            >
                                Annulla
                            </button>
                            <button
                                type="submit"
                                disabled={editForm.processing}
                                className="rounded-md bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 px-4 py-2 text-sm font-semibold text-white shadow-sm transition"
                            >
                                {editForm.processing ? "Aggiornamento..." : "Aggiorna"}
                            </button>
                        </div>
                    </form>
                </div>
            </Modal>
        </AuthenticatedLayout>
    );
}
