import { Plus, Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/Components/ui/card";
import AdminPagination from "@/Components/admin/shared/AdminPagination";
import TensionsTable from "@/Components/admin/tensions/TensionsTable";

export default function TensionsManagementCard({
    tensions = [],
    paginationLinks = [],
    searchQuery = "",
    onSearchChange,
    onCreateClick,
    onEdit,
    onDelete,
}) {
    return (
        <Card className="border-[#1C2333] bg-[#131823]">
            <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#1C2333]/50 pb-6">
                <div>
                    <CardTitle className="text-white">Gestione Tensioni</CardTitle>
                    <CardDescription className="text-slate-400">
                        Amministrazione dei focolai e hotspot geopolitici collegati ai report live.
                    </CardDescription>
                </div>
                <button
                    type="button"
                    onClick={onCreateClick}
                    className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 active:bg-indigo-800 shadow-sm"
                >
                    <Plus className="h-4 w-4" />
                    Nuova Tensione
                </button>
            </CardHeader>
            <CardContent className="p-6">
                
                {/* Campo di Ricerca */}
                <div className="mb-6 max-w-md">
                    <div className="relative rounded-md shadow-sm">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                            <Search className="h-4 w-4 text-slate-500" />
                        </div>
                        <input
                            key={searchQuery}
                            defaultValue={searchQuery}
                            placeholder="Cerca regione, stato o articolo..."
                            className="w-full rounded-md border border-[#1C2333] bg-[#0E1116] pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-indigo-500 transition duration-150"
                            onChange={(e) => onSearchChange(e.target.value)}
                        />
                    </div>
                </div>

                {/* Tabella Tensioni */}
                <TensionsTable tensions={tensions} onEdit={onEdit} onDelete={onDelete} />
                
                {/* Paginazione */}
                <AdminPagination links={paginationLinks} />
            </CardContent>
        </Card>
    );
}
