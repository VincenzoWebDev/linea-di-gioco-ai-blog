import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import React, { useState, createContext, useContext, Fragment as Fragment$1 } from "react";
import { A as ApplicationLogo } from "./ApplicationLogo-CQvrqD8g.mjs";
import { Link, usePage } from "@inertiajs/react";
import { Transition } from "@headlessui/react";
import { LayoutDashboard, Newspaper, Tags, Globe2, Settings, Image } from "lucide-react";
import { S as SeoHead } from "./SeoHead-Db0AKnQ7.mjs";
const DropDownContext = createContext();
const Dropdown = ({ children }) => {
  const [open, setOpen] = useState(false);
  const toggleOpen = () => {
    setOpen((previousState) => !previousState);
  };
  return /* @__PURE__ */ jsx(DropDownContext.Provider, { value: { open, setOpen, toggleOpen }, children: /* @__PURE__ */ jsx("div", { className: "relative", children }) });
};
const Trigger = ({ children }) => {
  const { open, setOpen, toggleOpen } = useContext(DropDownContext);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { onClick: toggleOpen, children }),
    open && /* @__PURE__ */ jsx("div", { className: "fixed inset-0 z-40", onClick: () => setOpen(false) })
  ] });
};
const Content = ({ align = "right", width = "48", contentClasses = "py-1 bg-white", children }) => {
  const { open, setOpen } = useContext(DropDownContext);
  let alignmentClasses = "origin-top";
  if (align === "left") {
    alignmentClasses = "ltr:origin-top-left rtl:origin-top-right start-0";
  } else if (align === "right") {
    alignmentClasses = "ltr:origin-top-right rtl:origin-top-left end-0";
  }
  let widthClasses = "";
  if (width === "48") {
    widthClasses = "w-48";
  }
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
    Transition,
    {
      as: Fragment$1,
      show: open,
      enter: "transition ease-out duration-200",
      enterFrom: "opacity-0 scale-95",
      enterTo: "opacity-100 scale-100",
      leave: "transition ease-in duration-75",
      leaveFrom: "opacity-100 scale-100",
      leaveTo: "opacity-0 scale-95",
      children: /* @__PURE__ */ jsx(
        "div",
        {
          className: `absolute z-50 mt-2 rounded-md shadow-lg ${alignmentClasses} ${widthClasses}`,
          onClick: () => setOpen(false),
          children: /* @__PURE__ */ jsx("div", { className: `rounded-md ring-1 ring-black ring-opacity-5 ` + contentClasses, children })
        }
      )
    }
  ) });
};
const DropdownLink = ({ className = "", children, ...props }) => {
  return /* @__PURE__ */ jsx(
    Link,
    {
      ...props,
      className: "block w-full px-4 py-2 text-start text-sm leading-5 text-slate-300 hover:bg-[#1C2333] hover:text-white focus:outline-none focus:bg-[#1C2333] transition duration-150 ease-in-out " + className,
      children
    }
  );
};
Dropdown.Trigger = Trigger;
Dropdown.Content = Content;
Dropdown.Link = DropdownLink;
function ResponsiveNavLink({ active = false, className = "", children, ...props }) {
  return /* @__PURE__ */ jsx(
    Link,
    {
      ...props,
      className: `w-full flex items-start ps-3 pe-4 py-2 border-l-4 ${active ? "border-indigo-400 text-indigo-700 bg-indigo-50 focus:text-indigo-800 focus:bg-indigo-100 focus:border-indigo-700" : "border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-gray-300 focus:text-gray-800 focus:bg-gray-50 focus:border-gray-300"} text-base font-medium focus:outline-none transition duration-150 ease-in-out ${className}`,
      children
    }
  );
}
function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const page = usePage();
  const currentPath = normalizePath$1(page.url);
  const items = [
    {
      label: "Dashboard",
      href: route("admin.dashboard"),
      Icon: LayoutDashboard,
      isActive: (path) => path === "/admin/dashboard" || path === "/admin"
    },
    {
      label: "Articoli",
      href: route("admin.posts.index"),
      Icon: Newspaper,
      isActive: (path) => path.startsWith("/admin/posts")
    },
    {
      label: "Categorie",
      href: route("admin.categories.index"),
      Icon: Tags,
      isActive: (path) => path.startsWith("/admin/categories")
    },
    {
      label: "Tensioni",
      href: route("admin.tensions.index"),
      Icon: Globe2,
      isActive: (path) => path.startsWith("/admin/tensions")
    },
    {
      label: "Impostazioni",
      href: route("admin.settings.index"),
      Icon: Settings,
      isActive: (path) => path.startsWith("/admin/settings")
    },
    {
      label: "Media",
      href: route("admin.media.index"),
      Icon: Image,
      isActive: (path) => path.startsWith("/admin/media")
    }
  ];
  return /* @__PURE__ */ jsxs(
    "aside",
    {
      className: `hidden md:flex md:flex-col bg-[#111622] border-r border-[#1C2333] transition-all duration-200 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto ${isCollapsed ? "w-16" : "w-64"}`,
      children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between h-16 px-4 border-b border-[#1C2333]", children: [
          !isCollapsed && /* @__PURE__ */ jsx("div", { className: "text-xs font-bold font-serif uppercase tracking-widest text-slate-300", children: "Navigazione" }),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => setIsCollapsed((previous) => !previous),
              className: "inline-flex items-center justify-center h-8 w-8 rounded-md text-slate-400 hover:bg-[#1C2333] hover:text-white transition",
              "aria-label": "Toggle sidebar",
              children: /* @__PURE__ */ jsx(
                "svg",
                {
                  className: "h-4 w-4",
                  viewBox: "0 0 20 20",
                  fill: "currentColor",
                  children: /* @__PURE__ */ jsx(
                    "path",
                    {
                      fillRule: "evenodd",
                      d: "M3 5h14v2H3V5zm0 4h10v2H3V9zm0 4h14v2H3v-2z",
                      clipRule: "evenodd"
                    }
                  )
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ jsx("nav", { className: "flex-1 p-3 space-y-1", children: items.map((item) => {
          const isActive = item.isActive(currentPath);
          return /* @__PURE__ */ jsxs(
            Link,
            {
              href: item.href,
              className: `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all duration-150 ${isActive ? "bg-indigo-600/10 text-indigo-400 border-l-2 border-indigo-500 pl-2.5" : "text-slate-400 hover:bg-[#131823] hover:text-white border-l-2 border-transparent"}`,
              children: [
                /* @__PURE__ */ jsx("span", { className: `inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors ${isActive ? "bg-indigo-500/15 text-indigo-400" : "bg-[#131823] text-slate-400"}`, children: /* @__PURE__ */ jsx(item.Icon, { className: "h-4 w-4" }) }),
                !isCollapsed && /* @__PURE__ */ jsx("span", { className: "truncate", children: item.label })
              ]
            },
            item.label
          );
        }) })
      ]
    }
  );
}
function normalizePath$1(url) {
  if (typeof url !== "string" || url.trim() === "") {
    return "/";
  }
  const [path] = url.split("?");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized.length > 1 ? normalized.replace(/\/+$/, "") : normalized;
}
function Authenticated({ user, header, children }) {
  const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);
  const page = usePage();
  const currentPath = normalizePath(page.url);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-[#0E1116] text-[#E5E7EB] flex flex-col font-sans", children: [
    /* @__PURE__ */ jsx(SeoHead, { robots: "noindex,nofollow" }),
    /* @__PURE__ */ jsxs("nav", { className: "bg-[#131823] border-b border-[#1C2333] sticky top-0 z-50 h-16", children: [
      /* @__PURE__ */ jsx("div", { className: "max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-between h-16", children: [
        /* @__PURE__ */ jsx("div", { className: "flex", children: /* @__PURE__ */ jsx("div", { className: "shrink-0 flex items-center", children: /* @__PURE__ */ jsxs(
          Link,
          {
            href: "/",
            className: "flex items-center gap-3 group",
            children: [
              /* @__PURE__ */ jsx("div", { className: "flex h-10 w-10 items-center justify-center bg-[#111622] border border-[#1C2333] rounded-lg p-0.5 transition duration-150 group-hover:border-indigo-500/30", children: /* @__PURE__ */ jsx(ApplicationLogo, { className: "h-8 w-8" }) }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsx("span", { className: "font-serif text-base text-white font-semibold transition group-hover:text-indigo-400", children: "Linea di gioco" }),
                /* @__PURE__ */ jsx("span", { className: "text-[10px] uppercase tracking-wider text-indigo-400 font-mono border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 rounded", children: "Admin" })
              ] })
            ]
          }
        ) }) }),
        /* @__PURE__ */ jsxs("div", { className: "hidden sm:flex sm:items-center sm:ms-6 gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "ms-3 relative", children: /* @__PURE__ */ jsxs(Dropdown, { children: [
            /* @__PURE__ */ jsx(Dropdown.Trigger, { children: /* @__PURE__ */ jsx("span", { className: "inline-flex rounded-md", children: /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                className: "inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-slate-300 bg-[#131823] hover:text-white hover:bg-[#1C2333] focus:outline-none transition ease-in-out duration-150",
                children: [
                  /* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse" }),
                  user.name,
                  /* @__PURE__ */ jsx(
                    "svg",
                    {
                      className: "ms-2 -me-0.5 h-4 w-4",
                      xmlns: "http://www.w3.org/2000/svg",
                      viewBox: "0 0 20 20",
                      fill: "currentColor",
                      children: /* @__PURE__ */ jsx(
                        "path",
                        {
                          fillRule: "evenodd",
                          d: "M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z",
                          clipRule: "evenodd"
                        }
                      )
                    }
                  )
                ]
              }
            ) }) }),
            /* @__PURE__ */ jsxs(Dropdown.Content, { contentClasses: "py-1 bg-[#131823] border border-[#1C2333] text-[#E5E7EB]", children: [
              /* @__PURE__ */ jsx(Dropdown.Link, { href: route("profile.edit"), children: "Profile" }),
              /* @__PURE__ */ jsx(Dropdown.Link, { href: route("logout"), method: "post", as: "button", children: "Log Out" })
            ] })
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "ms-3", children: /* @__PURE__ */ jsx(
            Link,
            {
              href: route("home"),
              target: "_blank",
              className: "inline-flex items-center px-4 py-2 border border-[#1C2333] bg-[#111622] hover:bg-[#1C2333] text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white rounded-full transition duration-150",
              children: "Vai al blog"
            }
          ) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "-me-2 flex items-center sm:hidden", children: /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => setShowingNavigationDropdown(
              (previousState) => !previousState
            ),
            className: "inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-[#1C2333] focus:outline-none transition duration-150 ease-in-out",
            children: /* @__PURE__ */ jsxs(
              "svg",
              {
                className: "h-6 w-6",
                stroke: "currentColor",
                fill: "none",
                viewBox: "0 0 24 24",
                children: [
                  /* @__PURE__ */ jsx(
                    "path",
                    {
                      className: !showingNavigationDropdown ? "inline-flex" : "hidden",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      strokeWidth: "2",
                      d: "M4 6h16M4 12h16M4 18h16"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "path",
                    {
                      className: showingNavigationDropdown ? "inline-flex" : "hidden",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      strokeWidth: "2",
                      d: "M6 18L18 6M6 6l12 12"
                    }
                  )
                ]
              }
            )
          }
        ) })
      ] }) }),
      /* @__PURE__ */ jsxs(
        "div",
        {
          className: (showingNavigationDropdown ? "block" : "hidden") + " sm:hidden bg-[#131823] border-t border-[#1C2333]",
          children: [
            /* @__PURE__ */ jsx("div", { className: "pt-2 pb-3 space-y-1", children: [
              {
                label: "Dashboard",
                href: route("admin.dashboard"),
                active: currentPath === "/admin/dashboard" || currentPath === "/admin"
              },
              {
                label: "Articoli",
                href: route("admin.posts.index"),
                active: currentPath.startsWith("/admin/posts")
              },
              {
                label: "Categorie",
                href: route("admin.categories.index"),
                active: currentPath.startsWith(
                  "/admin/categories"
                )
              },
              {
                label: "Tensioni",
                href: route("admin.tensions.index"),
                active: currentPath.startsWith(
                  "/admin/tensions"
                )
              },
              {
                label: "Media",
                href: route("admin.media.index"),
                active: currentPath.startsWith("/admin/media")
              },
              {
                label: "Impostazioni",
                href: route("admin.settings.index"),
                active: currentPath.startsWith(
                  "/admin/settings"
                )
              }
            ].map((item) => /* @__PURE__ */ jsx(
              ResponsiveNavLink,
              {
                href: item.href,
                active: item.active,
                className: item.active ? "border-indigo-500 text-indigo-400 bg-indigo-950/20" : "text-slate-300 hover:bg-[#1C2333] hover:text-white",
                children: item.label
              },
              item.label
            )) }),
            /* @__PURE__ */ jsxs("div", { className: "pt-4 pb-1 border-t border-[#1C2333]", children: [
              /* @__PURE__ */ jsxs("div", { className: "px-4", children: [
                /* @__PURE__ */ jsx("div", { className: "font-medium text-base text-white", children: user.name }),
                /* @__PURE__ */ jsx("div", { className: "font-medium text-sm text-slate-400", children: user.email })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "mt-3 space-y-1", children: [
                /* @__PURE__ */ jsx(
                  ResponsiveNavLink,
                  {
                    href: route("profile.edit"),
                    className: "text-slate-300 hover:bg-[#1C2333] hover:text-white",
                    children: "Profile"
                  }
                ),
                /* @__PURE__ */ jsx(
                  ResponsiveNavLink,
                  {
                    method: "post",
                    href: route("logout"),
                    as: "button",
                    className: "text-slate-300 hover:bg-[#1C2333] hover:text-white",
                    children: "Log Out"
                  }
                )
              ] })
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-1", children: [
      /* @__PURE__ */ jsx(Sidebar, {}),
      /* @__PURE__ */ jsx("main", { className: "flex-1 bg-[#0E1116] py-10 min-w-0", children: /* @__PURE__ */ jsx("div", { className: "max-w-[1600px] px-4 sm:px-6 lg:px-8 space-y-8", children }) })
    ] })
  ] });
}
function normalizePath(url) {
  if (typeof url !== "string" || url.trim() === "") {
    return "/";
  }
  const [path] = url.split("?");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized.length > 1 ? normalized.replace(/\/+$/, "") : normalized;
}
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
const Card = React.forwardRef(function Card2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref,
      className: cn("rounded-xl border border-[#1C2333] bg-[#131823] text-[#E5E7EB] shadow-sm", className),
      ...props
    }
  );
});
const CardHeader = React.forwardRef(function CardHeader2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx("div", { ref, className: cn("flex flex-col space-y-1.5 p-6", className), ...props });
});
const CardTitle = React.forwardRef(function CardTitle2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx(
    "h3",
    {
      ref,
      className: cn("text-lg font-semibold leading-none tracking-tight text-white", className),
      ...props
    }
  );
});
const CardDescription = React.forwardRef(function CardDescription2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx("p", { ref, className: cn("text-sm text-slate-400", className), ...props });
});
const CardContent = React.forwardRef(function CardContent2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx("div", { ref, className: cn("p-6 pt-0", className), ...props });
});
React.forwardRef(function CardFooter2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx("div", { ref, className: cn("flex items-center p-6 pt-0", className), ...props });
});
export {
  Authenticated as A,
  Card as C,
  CardContent as a,
  CardDescription as b,
  CardHeader as c,
  CardTitle as d
};
