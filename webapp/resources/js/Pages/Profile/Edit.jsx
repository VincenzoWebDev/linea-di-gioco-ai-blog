import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import DeleteUserForm from "./Partials/DeleteUserForm";
import UpdatePasswordForm from "./Partials/UpdatePasswordForm";
import UpdateProfileInformationForm from "./Partials/UpdateProfileInformationForm";
import { Head } from "@inertiajs/react";
import { Card } from "@/Components/ui/card";

export default function Edit({ auth, mustVerifyEmail, status }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-serif font-semibold text-xl text-white leading-tight">
                    Profilo Utente
                </h2>
            }
        >
            <Head title="Profilo Amministratore" />

            <div className="py-6 space-y-6 max-w-3xl">
                {/* Informazioni Profilo */}
                <Card className="p-6 border-[#1C2333] bg-[#131823] shadow-lg">
                    <UpdateProfileInformationForm
                        mustVerifyEmail={mustVerifyEmail}
                        status={status}
                        className="w-full"
                    />
                </Card>

                {/* Aggiorna Password */}
                <Card className="p-6 border-[#1C2333] bg-[#131823] shadow-lg">
                    <UpdatePasswordForm className="w-full" />
                </Card>

                {/* Cancella Account */}
                <Card className="p-6 border-[#1C2333] bg-[#131823] shadow-lg border-rose-500/10 bg-rose-500/5">
                    <DeleteUserForm className="w-full" />
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
