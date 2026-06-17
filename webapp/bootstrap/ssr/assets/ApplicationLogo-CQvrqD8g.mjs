import { jsx } from "react/jsx-runtime";
import { l as logo } from "./SeoHead-Db0AKnQ7.mjs";
function ApplicationLogo({ className = "", ...props }) {
  return /* @__PURE__ */ jsx(
    "img",
    {
      src: logo,
      alt: "Logo Linea di gioco",
      className: `object-contain ${className}`,
      width: 56,
      height: 56,
      decoding: "async",
      ...props
    }
  );
}
export {
  ApplicationLogo as A
};
