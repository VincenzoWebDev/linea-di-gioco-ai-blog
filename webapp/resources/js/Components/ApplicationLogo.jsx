import logo from "@/assets/linea-di-gioco-logo.webp";

export default function ApplicationLogo({ className = "", ...props }) {
    return (
        <img
            src={logo}
            alt="Logo Linea di gioco"
            className={`object-contain ${className}`}
            width={56}
            height={56}
            decoding="async"
            {...props}
        />
    );
}
