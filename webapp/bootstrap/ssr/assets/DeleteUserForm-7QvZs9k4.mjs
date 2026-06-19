import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useRef } from "react";
import { I as InputError } from "./InputError-cRVTeK4i.mjs";
import { I as InputLabel } from "./InputLabel-JFfk9-Bx.mjs";
import { M as Modal } from "./Modal-C7pW1JIc.mjs";
import { T as TextInput } from "./TextInput-BQdwyL4f.mjs";
import { useForm } from "@inertiajs/react";
import "@headlessui/react";
function DangerButton({ className = "", disabled, children, ...props }) {
  return /* @__PURE__ */ jsx(
    "button",
    {
      ...props,
      className: `inline-flex items-center px-4 py-2 bg-red-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-red-500 active:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition ease-in-out duration-150 ${disabled && "opacity-25"} ` + className,
      disabled,
      children
    }
  );
}
function SecondaryButton({ type = "button", className = "", disabled, children, ...props }) {
  return /* @__PURE__ */ jsx(
    "button",
    {
      ...props,
      type,
      className: `inline-flex items-center px-4 py-2 bg-[#111622] border border-[#1C2333] rounded-md font-semibold text-xs text-slate-300 uppercase tracking-widest shadow-sm hover:bg-[#1C2333] hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-[#131823] disabled:opacity-25 transition ease-in-out duration-150 ${disabled && "opacity-25"} ` + className,
      disabled,
      children
    }
  );
}
function DeleteUserForm({ className = "" }) {
  const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
  const passwordInput = useRef();
  const {
    data,
    setData,
    delete: destroy,
    processing,
    reset,
    errors
  } = useForm({
    password: ""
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
      onFinish: () => reset()
    });
  };
  const closeModal = () => {
    setConfirmingUserDeletion(false);
    reset();
  };
  return /* @__PURE__ */ jsxs("section", { className: `space-y-6 ${className}`, children: [
    /* @__PURE__ */ jsxs("header", { className: "border-b border-rose-500/20 pb-4", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-lg font-serif font-semibold text-rose-400", children: "Elimina Account Amministratore" }),
      /* @__PURE__ */ jsx("p", { className: "mt-1.5 text-sm text-slate-400", children: "Una volta eliminato l'account, tutte le risorse e i dati associati verranno cancellati in modo permanente." })
    ] }),
    /* @__PURE__ */ jsx(DangerButton, { onClick: confirmUserDeletion, className: "bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white font-semibold", children: "Elimina Account" }),
    /* @__PURE__ */ jsx(Modal, { show: confirmingUserDeletion, onClose: closeModal, maxWidth: "lg", children: /* @__PURE__ */ jsxs("form", { onSubmit: deleteUser, className: "p-6", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-lg font-serif font-semibold text-white border-b border-[#1C2333]/50 pb-3", children: "Sei sicuro di voler eliminare questo account?" }),
      /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm text-slate-400", children: "Una volta eliminato l'account, tutti i tuoi privilegi e i dati associati andranno persi per sempre. Inserisci la tua password per confermare l'operazione." }),
      /* @__PURE__ */ jsxs("div", { className: "mt-6 space-y-1", children: [
        /* @__PURE__ */ jsx(InputLabel, { htmlFor: "password", value: "Password", className: "sr-only" }),
        /* @__PURE__ */ jsx(
          TextInput,
          {
            id: "password",
            type: "password",
            name: "password",
            ref: passwordInput,
            value: data.password,
            onChange: (e) => setData("password", e.target.value),
            className: "mt-1.5 block w-full",
            isFocused: true,
            placeholder: "Inserisci la password di conferma...",
            required: true
          }
        ),
        /* @__PURE__ */ jsx(InputError, { message: errors.password, className: "mt-2" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-6 flex justify-end gap-3 pt-4 border-t border-[#1C2333] mt-6", children: [
        /* @__PURE__ */ jsx(SecondaryButton, { onClick: closeModal, className: "px-4 py-2.5", children: "Annulla" }),
        /* @__PURE__ */ jsx(
          DangerButton,
          {
            type: "submit",
            disabled: processing,
            className: "bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white font-semibold px-4 py-2.5",
            children: processing ? "Eliminazione..." : "Elimina Account"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  DeleteUserForm as default
};
