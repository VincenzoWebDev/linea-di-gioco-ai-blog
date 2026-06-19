import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import { Link, useForm, usePage } from "@inertiajs/react";
import { Transition } from "@headlessui/react";

export default function UpdateProfileInformation({ mustVerifyEmail, status, className = "" }) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
        name: user.name,
        email: user.email,
    });

    const submit = (e) => {
        e.preventDefault();
        patch(route("profile.update"));
    };

    return (
        <section className={className}>
            <header className="border-b border-[#1C2333]/50 pb-4">
                <h2 className="text-lg font-serif font-semibold text-white">Informazioni Profilo</h2>
                <p className="mt-1.5 text-sm text-slate-400">
                    Aggiorna il nome utente e l'indirizzo email del tuo account amministrativo.
                </p>
            </header>

            <form onSubmit={submit} className="mt-6 space-y-5">
                <div className="space-y-1">
                    <InputLabel htmlFor="name" value="Nome Completo" />
                    <TextInput
                        id="name"
                        className="mt-1.5 block w-full"
                        value={data.name}
                        onChange={(e) => setData("name", e.target.value)}
                        required
                        isFocused
                        autoComplete="name"
                    />
                    <InputError className="mt-2" message={errors.name} />
                </div>

                <div className="space-y-1">
                    <InputLabel htmlFor="email" value="Indirizzo Email" />
                    <TextInput
                        id="email"
                        type="email"
                        className="mt-1.5 block w-full"
                        value={data.email}
                        onChange={(e) => setData("email", e.target.value)}
                        required
                        autoComplete="username"
                    />
                    <InputError className="mt-2" message={errors.email} />
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
                        <p className="text-sm text-amber-400 font-medium">
                            Il tuo indirizzo email non è verificato.
                            <Link
                                href={route("verification.send")}
                                method="post"
                                as="button"
                                className="underline ml-2 hover:text-white font-semibold transition"
                            >
                                Clicca qui per inviare nuovamente l'email di verifica.
                            </Link>
                        </p>

                        {status === "verification-link-sent" && (
                            <div className="mt-2 text-xs font-semibold text-emerald-400">
                                Un nuovo link di verifica è stato inviato al tuo indirizzo email.
                            </div>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-4 pt-2">
                    <PrimaryButton 
                        disabled={processing}
                        className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold"
                    >
                        Salva Informazioni
                    </PrimaryButton>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-sm text-emerald-400 font-semibold">Profilo aggiornato con successo.</p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
