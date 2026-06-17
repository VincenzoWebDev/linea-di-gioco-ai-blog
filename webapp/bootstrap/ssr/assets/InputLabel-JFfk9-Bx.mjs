import { jsx } from "react/jsx-runtime";
function InputLabel({ value, className = "", children, ...props }) {
  return /* @__PURE__ */ jsx("label", { ...props, className: `block font-medium text-sm text-slate-300 ` + className, children: value ? value : children });
}
export {
  InputLabel as I
};
