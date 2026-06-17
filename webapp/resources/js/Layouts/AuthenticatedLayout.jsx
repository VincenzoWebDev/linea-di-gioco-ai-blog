import { useState } from "react";
import ApplicationLogo from "@/Components/ApplicationLogo";
import Dropdown from "@/Components/Dropdown";
import NavLink from "@/Components/NavLink";
import ResponsiveNavLink from "@/Components/ResponsiveNavLink";
import Sidebar from "@/Components/Sidebar";
import { Link, usePage } from "@inertiajs/react";
import SeoHead from "@/Components/Seo/SeoHead";

export default function Authenticated({ user, header, children }) {
    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);
    const page = usePage();
    const currentPath = normalizePath(page.url);

    return (
        <div className="min-h-screen bg-[#0E1116] text-[#E5E7EB] flex flex-col font-sans">
            <SeoHead robots="noindex,nofollow" />

            {/* Topbar fissa in alto */}
            <nav className="bg-[#131823] border-b border-[#1C2333] sticky top-0 z-50 h-16">
                <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex">
                            <div className="shrink-0 flex items-center">
                                <Link
                                    href="/"
                                    className="flex items-center gap-3 group"
                                >
                                    <div className="flex h-10 w-10 items-center justify-center bg-[#111622] border border-[#1C2333] rounded-lg p-0.5 transition duration-150 group-hover:border-indigo-500/30">
                                        <ApplicationLogo className="h-8 w-8" />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-serif text-base text-white font-semibold transition group-hover:text-indigo-400">
                                            Linea di gioco
                                        </span>
                                        <span className="text-[10px] uppercase tracking-wider text-indigo-400 font-mono border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 rounded">
                                            Admin
                                        </span>
                                    </div>
                                </Link>
                            </div>
                        </div>

                        <div className="hidden sm:flex sm:items-center sm:ms-6 gap-4">
                            <div className="ms-3 relative">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <span className="inline-flex rounded-md">
                                            <button
                                                type="button"
                                                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-slate-300 bg-[#131823] hover:text-white hover:bg-[#1C2333] focus:outline-none transition ease-in-out duration-150"
                                            >
                                                <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse" />
                                                {user.name}

                                                <svg
                                                    className="ms-2 -me-0.5 h-4 w-4"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </button>
                                        </span>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content contentClasses="py-1 bg-[#131823] border border-[#1C2333] text-[#E5E7EB]">
                                        <Dropdown.Link
                                            href={route("profile.edit")}
                                            className="text-slate-300 hover:bg-[#1C2333] hover:text-white"
                                        >
                                            Profile
                                        </Dropdown.Link>
                                        <Dropdown.Link
                                            href={route("logout")}
                                            method="post"
                                            as="button"
                                            className="text-slate-300 hover:bg-[#1C2333] hover:text-white"
                                        >
                                            Log Out
                                        </Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                            <div className="ms-3">
                                <Link
                                    href={route("home")}
                                    target="_blank"
                                    className="inline-flex items-center px-4 py-2 border border-[#1C2333] bg-[#111622] hover:bg-[#1C2333] text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white rounded-full transition duration-150"
                                >
                                    Vai al blog
                                </Link>
                            </div>
                        </div>

                        <div className="-me-2 flex items-center sm:hidden">
                            <button
                                onClick={() =>
                                    setShowingNavigationDropdown(
                                        (previousState) => !previousState,
                                    )
                                }
                                className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-[#1C2333] focus:outline-none transition duration-150 ease-in-out"
                            >
                                <svg
                                    className="h-6 w-6"
                                    stroke="currentColor"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        className={
                                            !showingNavigationDropdown
                                                ? "inline-flex"
                                                : "hidden"
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                    <path
                                        className={
                                            showingNavigationDropdown
                                                ? "inline-flex"
                                                : "hidden"
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <div
                    className={
                        (showingNavigationDropdown ? "block" : "hidden") +
                        " sm:hidden bg-[#131823] border-t border-[#1C2333]"
                    }
                >
                    <div className="pt-2 pb-3 space-y-1">
                        {[
                            {
                                label: "Dashboard",
                                href: route("admin.dashboard"),
                                active:
                                    currentPath === "/admin/dashboard" ||
                                    currentPath === "/admin",
                            },
                            {
                                label: "Articoli",
                                href: route("admin.posts.index"),
                                active: currentPath.startsWith("/admin/posts"),
                            },
                            {
                                label: "Categorie",
                                href: route("admin.categories.index"),
                                active: currentPath.startsWith(
                                    "/admin/categories",
                                ),
                            },
                            {
                                label: "Tensioni",
                                href: route("admin.tensions.index"),
                                active: currentPath.startsWith(
                                    "/admin/tensions",
                                ),
                            },
                            {
                                label: "Media",
                                href: route("admin.media.index"),
                                active: currentPath.startsWith("/admin/media"),
                            },
                            {
                                label: "Impostazioni",
                                href: route("admin.settings.index"),
                                active: currentPath.startsWith(
                                    "/admin/settings",
                                ),
                            },
                        ].map((item) => (
                            <ResponsiveNavLink
                                key={item.label}
                                href={item.href}
                                active={item.active}
                                className={
                                    item.active
                                        ? "border-indigo-500 text-indigo-400 bg-indigo-950/20"
                                        : "text-slate-300 hover:bg-[#1C2333] hover:text-white"
                                }
                            >
                                {item.label}
                            </ResponsiveNavLink>
                        ))}
                    </div>

                    <div className="pt-4 pb-1 border-t border-[#1C2333]">
                        <div className="px-4">
                            <div className="font-medium text-base text-white">
                                {user.name}
                            </div>
                            <div className="font-medium text-sm text-slate-400">
                                {user.email}
                            </div>
                        </div>

                        <div className="mt-3 space-y-1">
                            <ResponsiveNavLink
                                href={route("profile.edit")}
                                className="text-slate-300 hover:bg-[#1C2333] hover:text-white"
                            >
                                Profile
                            </ResponsiveNavLink>
                            <ResponsiveNavLink
                                method="post"
                                href={route("logout")}
                                as="button"
                                className="text-slate-300 hover:bg-[#1C2333] hover:text-white"
                            >
                                Log Out
                            </ResponsiveNavLink>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Layout principale: Sidebar estesa a sinistra dello schermo, content centrato */}
            <div className="flex flex-1">
                <Sidebar />
                <main className="flex-1 bg-[#0E1116] py-10 min-w-0">
                    <div className="max-w-[1600px] px-4 sm:px-6 lg:px-8 space-y-8">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}

function normalizePath(url) {
    if (typeof url !== "string" || url.trim() === "") {
        return "/";
    }

    const [path] = url.split("?");
    const normalized = path.startsWith("/") ? path : `/${path}`;

    return normalized.length > 1 ? normalized.replace(/\/+$/, "") : normalized;
}
