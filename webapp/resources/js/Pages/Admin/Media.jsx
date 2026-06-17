import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/Components/ui/card";
import { Image as ImageIcon } from "lucide-react";

export default function Media({ auth }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-serif font-semibold text-xl text-white leading-tight">
                    Libreria Media
                </h2>
            }
        >
            <Head title="Libreria Media" />

            <div className="py-6">
                <Card className="border-[#1C2333] bg-[#131823]">
                    <CardHeader className="border-b border-[#1C2333]/50 pb-6">
                        <CardTitle className="text-white flex items-center gap-2">
                            <ImageIcon className="h-5 w-5 text-indigo-400" />
                            Gestione File e Media
                        </CardTitle>
                        <CardDescription className="text-slate-400">Carica e organizza le copertine degli articoli geopolitici.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6">
                        <div className="text-sm text-slate-400 font-mono italic">Modulo libreria media pronto.</div>
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
