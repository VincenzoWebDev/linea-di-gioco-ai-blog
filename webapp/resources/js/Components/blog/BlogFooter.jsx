import { Link, usePage } from "@inertiajs/react";

export default function BlogFooter() {
    const { seo, settings = {} } = usePage().props;
    const twitterHandle = settings?.twitter_handle || (seo?.twitterSite ? seo.twitterSite.replace("@", "") : null);
    const telegramLink = settings?.telegram_link || null;
    const linkedinLink = settings?.linkedin_link || null;

    return (
        <footer className="border-t border-[#1C2333]">
            <div className="mx-auto z-10 relative flex max-w-6xl flex-col gap-8 px-6 py-10 text-sm text-[#6B7280] md:flex-row md:items-center md:justify-between">
                <div className="space-y-2">
                    <div className="font-serif text-base text-[#E5E7EB]">
                        {settings?.site_name || "Linea di gioco"}
                    </div>

                    <div>{settings?.footer_subtitle || "Osservatorio geopolitico e strategico."}</div>

                    <div className="max-w-md text-xs leading-relaxed text-[#4B5563]">
                        {settings?.footer_disclaimer || "Le notizie riportate sono rielaborazioni e sintesi basate su fonti pubbliche e testate giornalistiche esterne."}
                    </div>

                    {(twitterHandle || telegramLink || linkedinLink) && (
                        <div className="flex gap-4 pt-2">
                            {twitterHandle && (
                                <a
                                    href={`https://x.com/${twitterHandle}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#6B7280] hover:text-[#E5E7EB] transition-colors"
                                    aria-label="Seguici su X (Twitter)"
                                >
                                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                    </svg>
                                </a>
                            )}

                            {telegramLink && (
                                <a
                                    href={telegramLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#6B7280] hover:text-[#E5E7EB] transition-colors"
                                    aria-label="Seguici su Telegram"
                                >
                                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.1-.01-.13-.02-.03-.06-.02-.09-.01-.05.01-.85.54-2.39 1.56-.23.15-.43.23-.62.22-.2-.01-.6-.11-.89-.2-.36-.11-.65-.17-.62-.37.01-.1.29-.21.83-.34 5.25-2.28 8.76-3.79 10.53-4.52.84-.33 1.59-.39 2.05-.38.1-.01.32.02.46.14.12.11.16.27.15.41z"/>
                                    </svg>
                                </a>
                            )}

                            {linkedinLink && (
                                <a
                                    href={linkedinLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#6B7280] hover:text-[#E5E7EB] transition-colors"
                                    aria-label="Seguici su LinkedIn"
                                >
                                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                                    </svg>
                                </a>
                            )}
                        </div>
                    )}

                    <div className="pt-2 text-xs text-[#4B5563]">
                        © {new Date().getFullYear()} {settings?.footer_copyright || "Linea di Gioco. Tutti i diritti riservati."}
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.2em]">
                    <Link
                        href={route("home")}
                        className="transition hover:text-[#E5E7EB]"
                    >
                        Home
                    </Link>

                    <Link
                        href={route("blog.articles.index")}
                        className="transition hover:text-[#E5E7EB]"
                    >
                        Articoli
                    </Link>

                    <Link
                        href={route("contact")}
                        className="transition hover:text-[#E5E7EB]"
                    >
                        Contatti
                    </Link>

                    <Link
                        href={route("newsletter")}
                        className="transition hover:text-[#E5E7EB]"
                    >
                        Newsletter
                    </Link>

                    <Link
                        href={route("privacy-policy")}
                        className="transition hover:text-[#E5E7EB]"
                    >
                        Privacy
                    </Link>

                    <Link
                        href={route("cookie-policy")}
                        className="transition hover:text-[#E5E7EB]"
                    >
                        Cookie
                    </Link>
                </div>
            </div>
        </footer>
    );
}
