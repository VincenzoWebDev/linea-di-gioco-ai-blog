import { jsx } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
function AdminPagination({ links = [] }) {
  if (links.length <= 3) {
    return null;
  }
  return /* @__PURE__ */ jsx("div", { className: "mt-6 flex flex-wrap items-center justify-end gap-2", children: links.map((link, idx) => {
    const label = link.label.replace("&laquo;", "«").replace("&raquo;", "»");
    if (!link.url) {
      return /* @__PURE__ */ jsx(
        "span",
        {
          className: "rounded-md border border-[#1C2333] px-3 py-1.5 text-xs font-semibold text-slate-500 bg-[#111622]",
          children: label
        },
        `${idx}-${label}`
      );
    }
    return /* @__PURE__ */ jsx(
      Link,
      {
        href: link.url,
        preserveScroll: true,
        preserveState: true,
        className: `rounded-md border px-3 py-1.5 text-xs font-semibold transition ${link.active ? "border-indigo-500 bg-indigo-600 text-white shadow-sm" : "border-[#1C2333] bg-[#111622] text-slate-300 hover:bg-[#1C2333] hover:text-white"}`,
        children: label
      },
      `${idx}-${label}`
    );
  }) });
}
export {
  AdminPagination as A
};
