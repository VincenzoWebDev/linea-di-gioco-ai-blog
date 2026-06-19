import { jsxs, jsx } from "react/jsx-runtime";
import { I as InputError } from "./InputError-cRVTeK4i.mjs";
import { I as InputLabel } from "./InputLabel-JFfk9-Bx.mjs";
import { P as PrimaryButton } from "./PrimaryButton-C-TDjBGq.mjs";
import { T as TextInput } from "./TextInput-BQdwyL4f.mjs";
import { usePage, useForm, Link } from "@inertiajs/react";
import { Transition } from "@headlessui/react";
import "react";
function UpdateProfileInformation({ mustVerifyEmail, status, className = "" }) {
  const user = usePage().props.auth.user;
  const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
    name: user.name,
    email: user.email
  });
  const submit = (e) => {
    e.preventDefault();
    patch(route("profile.update"));
  };
  return /* @__PURE__ */ jsxs("section", { className, children: [
    /* @__PURE__ */ jsxs("header", { className: "border-b border-[#1C2333]/50 pb-4", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-lg font-serif font-semibold text-white", children: "Informazioni Profilo" }),
      /* @__PURE__ */ jsx("p", { className: "mt-1.5 text-sm text-slate-400", children: "Aggiorna il nome utente e l'indirizzo email del tuo account amministrativo." })
    ] }),
    /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "mt-6 space-y-5", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsx(InputLabel, { htmlFor: "name", value: "Nome Completo" }),
        /* @__PURE__ */ jsx(
          TextInput,
          {
            id: "name",
            className: "mt-1.5 block w-full",
            value: data.name,
            onChange: (e) => setData("name", e.target.value),
            required: true,
            isFocused: true,
            autoComplete: "name"
          }
        ),
        /* @__PURE__ */ jsx(InputError, { className: "mt-2", message: errors.name })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsx(InputLabel, { htmlFor: "email", value: "Indirizzo Email" }),
        /* @__PURE__ */ jsx(
          TextInput,
          {
            id: "email",
            type: "email",
            className: "mt-1.5 block w-full",
            value: data.email,
            onChange: (e) => setData("email", e.target.value),
            required: true,
            autoComplete: "username"
          }
        ),
        /* @__PURE__ */ jsx(InputError, { className: "mt-2", message: errors.email })
      ] }),
      mustVerifyEmail && user.email_verified_at === null && /* @__PURE__ */ jsxs("div", { className: "bg-amber-500/10 border border-amber-500/20 rounded-xl p-4", children: [
        /* @__PURE__ */ jsxs("p", { className: "text-sm text-amber-400 font-medium", children: [
          "Il tuo indirizzo email non è verificato.",
          /* @__PURE__ */ jsx(
            Link,
            {
              href: route("verification.send"),
              method: "post",
              as: "button",
              className: "underline ml-2 hover:text-white font-semibold transition",
              children: "Clicca qui per inviare nuovamente l'email di verifica."
            }
          )
        ] }),
        status === "verification-link-sent" && /* @__PURE__ */ jsx("div", { className: "mt-2 text-xs font-semibold text-emerald-400", children: "Un nuovo link di verifica è stato inviato al tuo indirizzo email." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 pt-2", children: [
        /* @__PURE__ */ jsx(
          PrimaryButton,
          {
            disabled: processing,
            className: "bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold",
            children: "Salva Informazioni"
          }
        ),
        /* @__PURE__ */ jsx(
          Transition,
          {
            show: recentlySuccessful,
            enter: "transition ease-in-out",
            enterFrom: "opacity-0",
            leave: "transition ease-in-out",
            leaveTo: "opacity-0",
            children: /* @__PURE__ */ jsx("p", { className: "text-sm text-emerald-400 font-semibold", children: "Profilo aggiornato con successo." })
          }
        )
      ] })
    ] })
  ] });
}
export {
  UpdateProfileInformation as default
};
