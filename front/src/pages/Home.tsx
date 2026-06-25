import { useNavigate, Link } from "react-router-dom";
import NavBarLanding from "../components/ui/NavBarLanding";
import {
  Lock,
  Users,
  FolderOpen,
  Search,
  LayoutDashboard,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import Footer from "../components/landingpage/Footer";

const FEATURES = [
  {
    icon: Lock,
    title: "Stockage chiffré",
    desc: "Vos fichiers protégés par chiffrement AES-256. Personne d'autre que vous ne peut y accéder.",
  },
  {
    icon: Users,
    title: "Partage en groupes",
    desc: "Créez des groupes et partagez vos documents en toute sécurité avec les personnes de confiance.",
  },
  {
    icon: FolderOpen,
    title: "Organisation intelligente",
    desc: "Rangez et retrouvez vos fichiers facilement grâce à une arborescence claire et intuitive.",
  },
  {
    icon: Search,
    title: "Recherche instantanée",
    desc: "Retrouvez n'importe quel document en quelques secondes, quel que soit le nombre de fichiers.",
  },
  {
    icon: LayoutDashboard,
    title: "Tableau de bord",
    desc: "Visualisez votre espace de stockage et votre activité récente en un coup d'œil.",
  },
  {
    icon: ShieldCheck,
    title: "Contrôle d'accès",
    desc: "Gérez précisément qui peut consulter, modifier ou partager chacun de vos documents.",
  },
];

const SECURITY_POINTS = [
  {
    title: "Chiffrement AES-256",
    desc: "Chaque fichier est chiffré individuellement avec le standard militaire AES-256 avant d'être stocké.",
  },
  {
    title: "Authentification sécurisée",
    desc: "Tokens JWT avec rotation automatique et sessions sécurisées à chaque connexion.",
  },
  {
    title: "Données sous contrôle",
    desc: "Vos données ne sont jamais partagées ni utilisées à d'autres fins. Vous restez propriétaire.",
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="relative bg-surface-primary text-white overflow-x-hidden">
      <NavBarLanding />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        {/* Blob central */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-125 w-125 rounded-full bg-aurora/6 blur-[120px]" />
        </div>
        {/* Blob haut-droit */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-aurora/4 blur-3xl" />
        {/* Grille décorative */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(91,230,240,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(91,230,240,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Contenu */}
        <div className="relative z-10 flex flex-col items-center text-center gap-7 max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-aurora/20 bg-aurora/5 px-4 py-1.5 text-xs font-medium text-aurora/80">
            <span>🔐</span>
            <span>Coffre-fort numérique sécurisé</span>
          </div>
          {/* H1 */}
          <h1 className="font-display text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
            Vos documents,
            <br />
            <span className="text-aurora">en sécurité.</span>
          </h1>
          {/* Sous-titre */}
          <p className="max-w-xl text-lg text-gray-400">
            Lockr centralise, protège et organise vos fichiers sensibles dans un
            espace chiffré, accessible uniquement par vous.
          </p>
          {/* CTA */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/signup"
              className="rounded-xl bg-aurora px-6 py-3 text-sm font-bold text-black hover:bg-aurora/80 transition-all duration-300 shadow-[0_0_24px_rgba(91,230,240,0.3)]"
            >
              Commencer gratuitement
            </Link>
            <a
              href="#fonctionnalites"
              className="rounded-xl border border-aurora/20 bg-aurora/10 px-6 py-3 text-sm font-medium text-aurora hover:bg-aurora/20 transition-all duration-200"
            >
              En savoir plus
            </a>
          </div>
          {/* Indicateur scroll */}
          <div className="flex flex-col items-center gap-1 opacity-40">
            <span className="text-xs text-gray-500">Défiler</span>
            <div className="h-8 w-px bg-linear-to-b from-aurora/40 to-transparent" />
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section
        id="fonctionnalites"
        className="relative py-28 px-4 sm:px-8 lg:px-20"
      >
        <div className="pointer-events-none absolute -left-40 top-1/2 -translate-y-1/2 h-100 w-100 rounded-full bg-aurora/4 blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-aurora/60 mb-3">
              Fonctionnalités
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-display">
              Tout ce dont vous avez besoin
            </h2>
            <p className="mt-4 text-gray-500 max-w-lg mx-auto text-sm leading-relaxed">
              Une suite complète d'outils pour gérer vos documents personnels en
              toute sécurité.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-[22px] border border-white/[0.07] backdrop-blur-xl p-6 flex flex-col gap-4 hover:border-aurora/20 transition-all duration-200 group"
                style={{
                  background:
                    "linear-gradient(160deg, rgba(12,15,20,0.8), rgba(255,255,255,0.01))",
                }}
              >
                <div className="w-10 h-10 rounded-xl bg-aurora/10 border border-aurora/15 flex items-center justify-center text-aurora shrink-0 group-hover:bg-aurora/15 transition-colors duration-200">
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1.5 font-display">
                    {title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECURITY ── */}
      <section
        id="securite"
        className="relative py-28 px-4 sm:px-8 lg:px-20 overflow-hidden"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, transparent, rgba(8,11,16,0.7) 50%, transparent)",
          }}
        />
        <div className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 h-125 w-125 rounded-full bg-aurora/5 blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Texte + points */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-aurora/60 mb-3">
              Sécurité
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 font-display">
              Sécurité de niveau
              <br />
              <span className="text-aurora">entreprise</span>
            </h2>
            <div className="flex flex-col gap-7">
              {SECURITY_POINTS.map(({ title, desc }) => (
                <div key={title} className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-xl bg-aurora/10 border border-aurora/15 flex items-center justify-center text-aurora shrink-0 mt-0.5">
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm mb-1 font-display">
                      {title}
                    </p>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Shield SVG décoratif */}
          <div className="flex items-center justify-center">
            <div className="relative w-72 h-72 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-aurora/8 animate-ping [animation-duration:4s]" />
              <div className="absolute inset-10 rounded-full border border-aurora/12" />
              <div className="absolute inset-20 rounded-full border border-aurora/18" />
              <div
                className="relative z-10 w-32 h-32 flex items-center justify-center rounded-[36px] bg-aurora/10 border border-aurora/20"
                style={{
                  boxShadow:
                    "0 0 60px rgba(91,230,240,0.15), 0 0 120px rgba(91,230,240,0.05)",
                }}
              >
                <ShieldCheck
                  size={56}
                  className="text-aurora"
                  strokeWidth={1.25}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="relative py-32 px-4 text-center overflow-hidden">
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-125 w-125 rounded-full bg-aurora/8 blur-[100px]" />
        {/* Ligne décorative haut */}
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-aurora/20 to-transparent" />

        <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center gap-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-aurora/60">
            Rejoindre Lockr
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-display">
            Prêt à sécuriser
            <br />
            vos documents ?
          </h2>
          <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
            Rejoignez des milliers d'utilisateurs qui font confiance à Lockr
            pour protéger leurs fichiers au quotidien.
          </p>
          <button
            type="button"
            onClick={() => navigate("/signup")}
            className="inline-flex items-center gap-2 rounded-xl px-8 py-4 bg-aurora text-black text-sm font-bold hover:bg-aurora/80 transition-all duration-200 shadow-[0_0_40px_rgba(91,230,240,0.25)] mt-2 font-display"
          >
            Créer mon compte
            <ArrowRight size={15} />
          </button>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <div id="a-propos">
        <Footer />
      </div>
    </div>
  );
}
