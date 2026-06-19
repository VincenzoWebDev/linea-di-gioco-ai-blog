import { useRef, useState } from "react";
import DangerButton from "@/Components/DangerButton";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import Modal from "@/Components/Modal";
import SecondaryButton from "@/Components/SecondaryButton";
import TextInput from "@/Components/TextInput";
import { useForm } from "@inertiajs/react";

export default function DeleteUserForm({ className = "" }) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const passwordInput = useRef();

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
    } = useForm({
        password: "",
    });

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    const deleteUser = (e) => {
        e.preventDefault();

        destroy(route("profile.destroy"), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);

        reset();
    };

    return (
        <section className={`space-y-6 ${className}`}>
            <header className="border-b border-rose-500/20 pb-4">
                <h2 className="text-lg font-serif font-semibold text-rose-400">Elimina Account Amministratore</h2>

                <p className="mt-1.5 text-sm text-slate-400">
                    Una volta eliminato l'account, tutte le risorse e i dati associati verranno cancellati in modo permanente.
                </p>
            </header>

            <DangerButton onClick={confirmUserDeletion} className="bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white font-semibold">
                Elimina Account
            </DangerButton>

            <Modal show={confirmingUserDeletion} onClose={closeModal} maxWidth="lg">
                <form onSubmit={deleteUser} className="p-6">
                    <h2 className="text-lg font-serif font-semibold text-white border-b border-[#1C2333]/50 pb-3">
                        Sei sicuro di voler eliminare questo account?
                    </h2>

                    <p className="mt-3 text-sm text-slate-400">
                        Una volta eliminato l'account, tutti i tuoi privilegi e i dati associati andranno persi per sempre.
                        Inserisci la tua password per confermare l'operazione.
                    </p>

                    <div className="mt-6 space-y-1">
                        <InputLabel htmlFor="password" value="Password" className="sr-only" />

                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            ref={passwordInput}
                            value={data.password}
                            onChange={(e) => setData("password", e.target.value)}
                            className="mt-1.5 block w-full"
                            isFocused
                            placeholder="Inserisci la password di conferma..."
                            required
                        />

                        <InputError message={errors.password} className="mt-2" />
                    </div>

                    <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-[#1C2333] mt-6">
                        <SecondaryButton onClick={closeModal} className="px-4 py-2.5">
                            Annulla
                        </SecondaryButton>

                        <DangerButton 
                            type="submit"
                            disabled={processing}
                            className="bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white font-semibold px-4 py-2.5"
                        >
                            {processing ? "Eliminazione..." : "Elimina Account"}
                        </DangerButton>
                    </div>
                </form>
            </Modal>
        </section>
    );
}
