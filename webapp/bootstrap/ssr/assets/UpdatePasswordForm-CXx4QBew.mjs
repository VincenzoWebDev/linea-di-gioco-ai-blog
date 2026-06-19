import { jsxs, jsx } from "react/jsx-runtime";
import { useRef } from "react";
import { I as InputError } from "./InputError-cRVTeK4i.mjs";
import { I as InputLabel } from "./InputLabel-JFfk9-Bx.mjs";
import { P as PrimaryButton } from "./PrimaryButton-C-TDjBGq.mjs";
import { T as TextInput } from "./TextInput-BQdwyL4f.mjs";
import { useForm } from "@inertiajs/react";
import { Transition } from "@headlessui/react";
function UpdatePasswordForm({ className = "" }) {
  const passwordInput = useRef();
  const currentPasswordInput = useRef();
  const { data, setData, errors, put, reset, processing, recentlySuccessful } = useForm({
    current_password: "",
    password: "",
    password_confirmation: ""
  });
  const updatePassword = (e) => {
    e.preventDefault();
    put(route("password.update"), {
      preserveScroll: true,
      onSuccess: () => reset(),
      onError: (errors2) => {
        if (errors2.password) {
          reset("password", "password_confirmation");
          passwordInput.current.focus();
        }
        if (errors2.current_password) {
          reset("current_password");
          currentPasswordInput.current.focus();
        }
      }
    });
  };
  return /* @__PURE__ */ jsxs("section", { className, children: [
    /* @__PURE__ */ jsxs("header", { className: "border-b border-[#1C2333]/50 pb-4", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-lg font-serif font-semibold text-white", children: "Aggiorna Password" }),
      /* @__PURE__ */ jsx("p", { className: "mt-1.5 text-sm text-slate-400", children: "Assicurati che il tuo account utilizzi una password lunga e complessa per rimanere sicuro." })
    ] }),
    /* @__PURE__ */ jsxs("form", { onSubmit: updatePassword, className: "mt-6 space-y-5", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsx(InputLabel, { htmlFor: "current_password", value: "Password Corrente" }),
        /* @__PURE__ */ jsx(
          TextInput,
          {
            id: "current_password",
            ref: currentPasswordInput,
            value: data.current_password,
            onChange: (e) => setData("current_password", e.target.value),
            type: "password",
            className: "mt-1.5 block w-full",
            autoComplete: "current-password",
            placeholder: "Inserisci la password attuale..."
          }
        ),
        /* @__PURE__ */ jsx(InputError, { message: errors.current_password, className: "mt-2" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsx(InputLabel, { htmlFor: "password", value: "Nuova Password" }),
        /* @__PURE__ */ jsx(
          TextInput,
          {
            id: "password",
            ref: passwordInput,
            value: data.password,
            onChange: (e) => setData("password", e.target.value),
            type: "password",
            className: "mt-1.5 block w-full",
            autoComplete: "new-password",
            placeholder: "Minimo 8 caratteri..."
          }
        ),
        /* @__PURE__ */ jsx(InputError, { message: errors.password, className: "mt-2" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsx(InputLabel, { htmlFor: "password_confirmation", value: "Conferma Nuova Password" }),
        /* @__PURE__ */ jsx(
          TextInput,
          {
            id: "password_confirmation",
            value: data.password_confirmation,
            onChange: (e) => setData("password_confirmation", e.target.value),
            type: "password",
            className: "mt-1.5 block w-full",
            autoComplete: "new-password",
            placeholder: "Ripeti la nuova password..."
          }
        ),
        /* @__PURE__ */ jsx(InputError, { message: errors.password_confirmation, className: "mt-2" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 pt-2", children: [
        /* @__PURE__ */ jsx(
          PrimaryButton,
          {
            disabled: processing,
            className: "bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold",
            children: "Aggiorna Password"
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
            children: /* @__PURE__ */ jsx("p", { className: "text-sm text-emerald-400 font-semibold", children: "Password aggiornata con successo." })
          }
        )
      ] })
    ] })
  ] });
}
export {
  UpdatePasswordForm as default
};
