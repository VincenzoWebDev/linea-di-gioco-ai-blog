import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/Components/ui/card";
import { FileText } from "lucide-react";

export default function Pages({ auth }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-serif font-semibold text-xl text-white leading-tight">
                    Gestione Pagine
                </h2>
            }
        >
            <Head title="Gestione Pagine" />

            <div className="py-6">
                <Card className="border-[#1C2333] bg-[#131823]">
                    <CardHeader className="border-b border-[#1C2333]/50 pb-6">
                        <CardTitle className="text-white flex items-center gap-2">
                            <FileText className="h-5 w-5 text-indigo-400" />
                            Elenco Pagine Statiche
                        </CardTitle>
                        <CardDescription className="text-slate-400">Modifica i contenuti delle pagine statiche istituzionali.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6">
                        <div className="text-sm text-slate-400 font-mono italic">Modulo pagine statiche pronto.</div>
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
