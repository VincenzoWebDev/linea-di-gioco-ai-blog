import { jsxs, jsx } from "react/jsx-runtime";
import { A as Authenticated } from "./AuthenticatedLayout-DTDrBR2Y.mjs";
import DeleteUserForm from "./DeleteUserForm-7QvZs9k4.mjs";
import UpdatePasswordForm from "./UpdatePasswordForm-CXx4QBew.mjs";
import UpdateProfileInformation from "./UpdateProfileInformationForm-B3aEu3jM.mjs";
import { Head } from "@inertiajs/react";
import { C as Card } from "./card-CC0R9nk3.mjs";
import "react";
import "./ApplicationLogo-CQvrqD8g.mjs";
import "./SeoHead-Db0AKnQ7.mjs";
import "@headlessui/react";
import "lucide-react";
import "./InputError-cRVTeK4i.mjs";
import "./InputLabel-JFfk9-Bx.mjs";
import "./Modal-C7pW1JIc.mjs";
import "./TextInput-BQdwyL4f.mjs";
import "./PrimaryButton-C-TDjBGq.mjs";
function Edit({ auth, mustVerifyEmail, status }) {
  return /* @__PURE__ */ jsxs(
    Authenticated,
    {
      user: auth.user,
      header: /* @__PURE__ */ jsx("h2", { className: "font-serif font-semibold text-xl text-white leading-tight", children: "Profilo Utente" }),
      children: [
        /* @__PURE__ */ jsx(Head, { title: "Profilo Amministratore" }),
        /* @__PURE__ */ jsxs("div", { className: "py-6 space-y-6 max-w-3xl", children: [
          /* @__PURE__ */ jsx(Card, { className: "p-6 border-[#1C2333] bg-[#131823] shadow-lg", children: /* @__PURE__ */ jsx(
            UpdateProfileInformation,
            {
              mustVerifyEmail,
              status,
              className: "w-full"
            }
          ) }),
          /* @__PURE__ */ jsx(Card, { className: "p-6 border-[#1C2333] bg-[#131823] shadow-lg", children: /* @__PURE__ */ jsx(UpdatePasswordForm, { className: "w-full" }) }),
          /* @__PURE__ */ jsx(Card, { className: "p-6 border-[#1C2333] bg-[#131823] shadow-lg border-rose-500/10 bg-rose-500/5", children: /* @__PURE__ */ jsx(DeleteUserForm, { className: "w-full" }) })
        ] })
      ]
    }
  );
}
export {
  Edit as default
};
