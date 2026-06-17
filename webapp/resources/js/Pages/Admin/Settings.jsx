import { useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm, usePage } from "@inertiajs/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/Components/ui/card";
import { Settings as SettingsIcon, Share2, Layout, Save, CheckCircle } from "lucide-react";
import InputError from "@/Components/InputError";
import PrimaryButton from "@/Components/PrimaryButton";

export default function Settings({ auth, settings }) {
    const [activeTab, setActiveTab] = useState("general");
    const [successMessage, setSuccessMessage] = useState(null);
    const { flash } = usePage().props;

    const { data, setData, put, processing, errors } = useForm({
        site_name: settings?.site_name || "",
        site_subtitle: settings?.site_subtitle || "",
        footer_subtitle: settings?.footer_subtitle || "",
        footer_disclaimer: settings?.footer_disclaimer || "",
        footer_copyright: settings?.footer_copyright || "",
        twitter_handle: settings?.twitter_handle || "",
        telegram_link: settings?.telegram_link || "",
        linkedin_link: settings?.linkedin_link || "",
    });

    const submit = (e) => {
        e.preventDefault();
        put(route("admin.settings.update", "all"), {
            preserveScroll: true,
            onSuccess: () => {
                setSuccessMessage("Configurazione salvata con successo e cache aggiornata!");
                setTimeout(() => setSuccessMessage(null), 5000);
            },
        });
    };

    const tabs = [
        { id: "general", label: "Generali", Icon: SettingsIcon, desc: "Branding e titoli principali del blog" },
        { id: "social", label: "Social Media", Icon: Share2, desc: "Profili social e icone condizionali" },
        { id: "footer", label: "Footer", Icon: Layout, desc: "Testi, disclaimer e copyright a piè di pagina" },
    ];

    const labelStyle = "text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5";
    const inputStyle = "w-full rounded-md border border-[#1C2333] bg-[#0E1116] text-white px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500 placeholder-slate-500 transition duration-150 shadow-sm";

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-serif font-semibold leading-tight text-white">
                    Impostazioni Blog
                </h2>
            }
        >
            <Head title="Impostazioni Blog" />

            <div className="py-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
                    
                    {/* Sidebar di Navigazione Tab */}
                    <div className="space-y-2 md:col-span-1">
                        <div className="bg-[#131823] border border-[#1C2333] rounded-xl p-2.5 space-y-1">
                            {tabs.map((tab) => {
                                const isActive = activeTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
                                            isActive
                                                ? "bg-indigo-600/10 text-indigo-400 border-l-4 border-indigo-500 shadow-sm"
                                                : "text-slate-400 hover:bg-[#1C2333]/50 hover:text-white border-l-4 border-transparent"
                                        }`}
                                    >
                                        <tab.Icon className={`h-4 w-4 shrink-0 ${isActive ? "text-indigo-400" : "text-slate-500"}`} />
                                        <div>
                                            <div className="font-semibold text-xs uppercase tracking-wider">{tab.label}</div>
                                            <p className="text-[10px] text-slate-500 font-normal hidden sm:block mt-0.5 leading-tight">{tab.desc}</p>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="rounded-xl bg-indigo-500/10 border border-indigo-500/20 p-4 mt-6">
                            <h4 className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">Note sulle Performance</h4>
                            <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                                I dati sono gestiti tramite un sistema di cache ad alte prestazioni (Redis). All'aggiornamento, la cache viene allineata in tempo reale senza caricare il database principale durante la navigazione degli utenti.
                            </p>
                        </div>
                    </div>

                    {/* Modulo delle Impostazioni */}
                    <div className="md:col-span-3">
                        <form onSubmit={submit} className="space-y-6">
                            
                            {successMessage && (
                                <div className="flex items-center gap-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-4 text-emerald-400 shadow-sm animate-fade-in">
                                    <CheckCircle className="h-5 w-5 shrink-0 text-emerald-400" />
                                    <span className="text-sm font-medium">{successMessage}</span>
                                </div>
                            )}

                            {(flash?.success || flash?.message) && !successMessage && (
                                <div className="flex items-center gap-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-4 text-emerald-400 shadow-sm">
                                    <CheckCircle className="h-5 w-5 shrink-0 text-emerald-400" />
                                    <span className="text-sm font-medium">{flash.success || flash.message}</span>
                                </div>
                            )}

                            {activeTab === "general" && (
                                <Card className="shadow-sm border-[#1C2333] bg-[#131823]">
                                    <CardHeader className="border-b border-[#1C2333]/50 pb-5">
                                        <CardTitle className="text-white flex items-center gap-2">
                                            <SettingsIcon className="h-5 w-5 text-indigo-400" />
                                            Branding & Informazioni Generali
                                        </CardTitle>
                                        <CardDescription className="text-slate-400">Personalizza il nome principale e il sottotitolo visibile nell'header del frontend.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="p-6 space-y-6">
                                        <div className="space-y-1">
                                            <label className={labelStyle}>Nome del Blog / Sito</label>
                                            <input
                                                type="text"
                                                value={data.site_name}
                                                onChange={(e) => setData("site_name", e.target.value)}
                                                className={inputStyle}
                                                placeholder="es. Linea di gioco"
                                                required
                                            />
                                            <p className="text-xs text-slate-500 mt-1">Questo nome compare nell'header, nel footer e nei meta tag del sito.</p>
                                            <InputError message={errors.site_name} />
                                        </div>

                                        <div className="space-y-1">
                                            <label className={labelStyle}>Sotto-titolo o Tagline</label>
                                            <input
                                                type="text"
                                                value={data.site_subtitle}
                                                onChange={(e) => setData("site_subtitle", e.target.value)}
                                                className={inputStyle}
                                                placeholder="es. Geopolitica"
                                                required
                                            />
                                            <p className="text-xs text-slate-500 mt-1">Sotto-titolo secondario posizionato sotto il nome principale nell'header.</p>
                                            <InputError message={errors.site_subtitle} />
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {activeTab === "social" && (
                                <Card className="shadow-sm border-[#1C2333] bg-[#131823]">
                                    <CardHeader className="border-b border-[#1C2333]/50 pb-5">
                                        <CardTitle className="text-white flex items-center gap-2">
                                            <Share2 className="h-5 w-5 text-indigo-400" />
                                            Collegamenti Social Media
                                        </CardTitle>
                                        <CardDescription className="text-slate-400">Inserisci i riferimenti dei tuoi profili. Se lasciati vuoti, le icone corrispondenti non verranno mostrate nel footer del sito.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="p-6 space-y-6">
                                        <div className="space-y-1">
                                            <label className={labelStyle}>Username X (ex Twitter)</label>
                                            <div className="relative rounded-md shadow-sm mt-1.5">
                                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                                    <span className="text-slate-500 text-sm">x.com/</span>
                                                </div>
                                                <input
                                                    type="text"
                                                    value={data.twitter_handle}
                                                    onChange={(e) => setData("twitter_handle", e.target.value)}
                                                    className="w-full rounded-md border border-[#1C2333] bg-[#0E1116] text-white pl-14 pr-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500 placeholder-slate-500 transition duration-150 shadow-sm"
                                                    placeholder="mio_profilo"
                                                />
                                            </div>
                                            <p className="text-xs text-slate-500 mt-1">Inserisci solo lo username finale (senza la chiocciola @ o l'intero URL).</p>
                                            <InputError message={errors.twitter_handle} />
                                        </div>

                                        <div className="space-y-1">
                                            <label className={labelStyle}>Link Canale Telegram</label>
                                            <input
                                                type="url"
                                                value={data.telegram_link}
                                                onChange={(e) => setData("telegram_link", e.target.value)}
                                                className={inputStyle}
                                                placeholder="https://t.me/mio_canale"
                                            />
                                            <p className="text-xs text-slate-500 mt-1">Inserisci l'indirizzo web completo (es. https://t.me/...)</p>
                                            <InputError message={errors.telegram_link} />
                                        </div>

                                        <div className="space-y-1">
                                            <label className={labelStyle}>Link Pagina LinkedIn</label>
                                            <input
                                                type="url"
                                                value={data.linkedin_link}
                                                onChange={(e) => setData("linkedin_link", e.target.value)}
                                                className={inputStyle}
                                                placeholder="https://linkedin.com/company/mia-pagina"
                                            />
                                            <p className="text-xs text-slate-500 mt-1">Inserisci l'indirizzo web completo di LinkedIn.</p>
                                            <InputError message={errors.linkedin_link} />
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {activeTab === "footer" && (
                                <Card className="shadow-sm border-[#1C2333] bg-[#131823]">
                                    <CardHeader className="border-b border-[#1C2333]/50 pb-5">
                                        <CardTitle className="text-white flex items-center gap-2">
                                            <Layout className="h-5 w-5 text-indigo-400" />
                                            Sezione Footer & Avvisi
                                        </CardTitle>
                                        <CardDescription className="text-slate-400">Personalizza i testi, i disclaimer informativi e i copyright posizionati nel footer di ogni pagina.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="p-6 space-y-6">
                                        <div className="space-y-1">
                                            <label className={labelStyle}>Sottotitolo Breve</label>
                                            <input
                                                type="text"
                                                value={data.footer_subtitle}
                                                onChange={(e) => setData("footer_subtitle", e.target.value)}
                                                className={inputStyle}
                                                placeholder="es. Osservatorio geopolitico e strategico."
                                            />
                                            <p className="text-xs text-slate-500 mt-1">Piccola frase descrittiva posta sotto il nome principale.</p>
                                            <InputError message={errors.footer_subtitle} />
                                        </div>

                                        <div className="space-y-1">
                                            <label className={labelStyle}>Disclaimer / Avvertenze sulle fonti</label>
                                            <textarea
                                                rows={4}
                                                value={data.footer_disclaimer}
                                                onChange={(e) => setData("footer_disclaimer", e.target.value)}
                                                className={inputStyle}
                                                placeholder="Inserisci la nota legale o informativa circa l'origine dei contenuti..."
                                            />
                                            <p className="text-xs text-slate-500 mt-1">Avviso legale utile per dichiarare la natura aggregativa o editoriale delle notizie.</p>
                                            <InputError message={errors.footer_disclaimer} />
                                        </div>

                                        <div className="space-y-1">
                                            <label className={labelStyle}>Testo di Copyright</label>
                                            <input
                                                type="text"
                                                value={data.footer_copyright}
                                                onChange={(e) => setData("footer_copyright", e.target.value)}
                                                className={inputStyle}
                                                placeholder="es. Linea di Gioco. Tutti i diritti riservati."
                                            />
                                            <p className="text-xs text-slate-500 mt-1">L'anno corrente viene generato automaticamente davanti a questo testo (es. © 2026 [Testo copyright]).</p>
                                            <InputError message={errors.footer_copyright} />
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            <div className="flex justify-end gap-3 pt-4 border-t border-[#1C2333]/50">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-md bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-150 flex items-center gap-2"
                                >
                                    <Save className="h-4 w-4" />
                                    {processing ? "Salvataggio..." : "Salva Impostazioni"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
