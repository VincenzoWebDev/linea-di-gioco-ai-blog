import { useRef } from "react";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import { useForm } from "@inertiajs/react";
import { Transition } from "@headlessui/react";

export default function UpdatePasswordForm({ className = "" }) {
    const passwordInput = useRef();
    const currentPasswordInput = useRef();

    const { data, setData, errors, put, reset, processing, recentlySuccessful } = useForm({
        current_password: "",
        password: "",
        password_confirmation: "",
    });

    const updatePassword = (e) => {
        e.preventDefault();

        put(route("password.update"), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset("password", "password_confirmation");
                    passwordInput.current.focus();
                }

                if (errors.current_password) {
                    reset("current_password");
                    currentPasswordInput.current.focus();
                }
            },
        });
    };

    return (
        <section className={className}>
            <header className="border-b border-[#1C2333]/50 pb-4">
                <h2 className="text-lg font-serif font-semibold text-white">Aggiorna Password</h2>
                <p className="mt-1.5 text-sm text-slate-400">
                    Assicurati che il tuo account utilizzi una password lunga e complessa per rimanere sicuro.
                </p>
            </header>

            <form onSubmit={updatePassword} className="mt-6 space-y-5">
                <div className="space-y-1">
                    <InputLabel htmlFor="current_password" value="Password Corrente" />
                    <TextInput
                        id="current_password"
                        ref={currentPasswordInput}
                        value={data.current_password}
                        onChange={(e) => setData("current_password", e.target.value)}
                        type="password"
                        className="mt-1.5 block w-full"
                        autoComplete="current-password"
                        placeholder="Inserisci la password attuale..."
                    />
                    <InputError message={errors.current_password} className="mt-2" />
                </div>

                <div className="space-y-1">
                    <InputLabel htmlFor="password" value="Nuova Password" />
                    <TextInput
                        id="password"
                        ref={passwordInput}
                        value={data.password}
                        onChange={(e) => setData("password", e.target.value)}
                        type="password"
                        className="mt-1.5 block w-full"
                        autoComplete="new-password"
                        placeholder="Minimo 8 caratteri..."
                    />
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="space-y-1">
                    <InputLabel htmlFor="password_confirmation" value="Conferma Nuova Password" />
                    <TextInput
                        id="password_confirmation"
                        value={data.password_confirmation}
                        onChange={(e) => setData("password_confirmation", e.target.value)}
                        type="password"
                        className="mt-1.5 block w-full"
                        autoComplete="new-password"
                        placeholder="Ripeti la nuova password..."
                    />
                    <InputError message={errors.password_confirmation} className="mt-2" />
                </div>

                <div className="flex items-center gap-4 pt-2">
                    <PrimaryButton 
                        disabled={processing}
                        className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold"
                    >
                        Aggiorna Password
                    </PrimaryButton>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-sm text-emerald-400 font-semibold">Password aggiornata con successo.</p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
