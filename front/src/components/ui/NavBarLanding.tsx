import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "../../assets/images/logo.png";

export default function NavBarLanding() {
    const [isScrolled, setIsScrolled] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const isHome = location.pathname === "/";

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 40);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollTo = (id: string) => {
        if (!isHome) {
            navigate("/");
            setTimeout(() => {
                document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
            }, 100);
        } else {
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
                isScrolled
                    ? "bg-surface-primary/85 backdrop-blur-md border-b border-white/5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
                    : "bg-transparent py-5"
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 shrink-0">
                    <img
                        src={logo}
                        alt="Lockr"
                        className="w-8 h-8 object-contain drop-shadow-[0_0_8px_rgba(91,230,240,0.4)]"
                    />
                    <span
                        className="text-xl font-bold text-white tracking-tight font-display"
                    >
                        Lock<span className="text-aurora">r</span>
                    </span>
                </Link>

                {/* Nav links — landing page only */}
                {isHome && (
                    <div className="hidden md:flex items-center gap-1">
                        {[
                            { label: "Fonctionnalités", anchor: "fonctionnalites" },
                            { label: "Sécurité", anchor: "securite" },
                            { label: "À propos", anchor: "a-propos" },
                        ].map(({ label, anchor }) => (
                            <button
                                key={anchor}
                                type="button"
                                onClick={() => scrollTo(anchor)}
                                className="px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200"
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                )}

                {/* CTAs */}
                <div className="flex items-center gap-2 shrink-0">
                    <button
                        type="button"
                        onClick={() => navigate("/signin")}
                        className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl text-sm font-semibold text-aurora border border-aurora/20 bg-aurora/5 hover:bg-aurora/15 transition-all duration-200"
                    >
                        Se connecter
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate("/signup")}
                        className="inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold text-black bg-aurora hover:bg-aurora/80 transition-all duration-200 font-display"
                    >
                        Commencer
                    </button>
                </div>
            </div>
        </nav>
    );
}
