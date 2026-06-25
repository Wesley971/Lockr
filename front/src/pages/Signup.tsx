import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import axios from "axios";
import Logo from "../assets/images/logo.png";
import { AuthApi } from "../api/auth.api";
import type { SignupData } from "../types/auth.types";

type SignupFormData = SignupData & { confirmPassword: string };

const Signup = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<SignupFormData>();

    const passwordValue = watch("password", "");

    const getPasswordStrength = () => {
        if (!passwordValue) return { val: 0, label: "Vide", color: "#ef4444" };
        const criteria = [
            passwordValue.length >= 8,
            /[A-Z]/.test(passwordValue),
            /[0-9]/.test(passwordValue),
            /[@$!%*?&.]/.test(passwordValue),
        ];
        const score = criteria.filter(Boolean).length;
        if (score <= 1) return { val: 25, label: "Faible", color: "#ef4444" };
        if (score === 2) return { val: 50, label: "Moyen", color: "#f59e0b" };
        if (score === 3) return { val: 75, label: "Fort", color: "#3b82f6" };
        return { val: 100, label: "Très fort", color: "#5BE6F0" };
    };

    const strength = getPasswordStrength();

    const handleForm: SubmitHandler<SignupFormData> = async (data) => {
        setIsLoading(true);
        setErrorMessage(null);
        try {
            await AuthApi.signup({
                email: data.email,
                password: data.password,
                firstName: data.firstName,
                lastName: data.lastName,
            });
            navigate("/signin");
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                const status = error.response?.status;
                if (status === 409) {
                    setErrorMessage("Cette adresse email est déjà utilisée.");
                } else if (status === 400) {
                    setErrorMessage("Données invalides. Vérifiez les champs.");
                } else {
                    setErrorMessage("Une erreur est survenue. Réessayez.");
                }
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center bg-surface-primary overflow-hidden p-4">
            {/* Blobs décoratifs */}
            <div className="pointer-events-none absolute -top-40 -left-40 h-125 w-125 rounded-full bg-aurora/6 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-40 -right-40 h-100 w-100 rounded-full bg-aurora/4 blur-3xl" />

            {/* Card glassmorphism */}
            <div
                className="relative z-10 w-full max-w-110 rounded-[22px] border border-white/9 backdrop-blur-xl px-8 py-10"
                style={{
                    background: "linear-gradient(160deg, rgba(12,15,20,0.95), rgba(255,255,255,0.015))",
                    boxShadow: "0 0 40px rgba(91,230,240,0.05), 0 0 80px rgba(91,230,240,0.02)",
                }}
            >
                {/* Header */}
                <div className="flex flex-col items-center mb-8">
                    <div className="flex items-center gap-2 mb-3">
                        <img
                            src={Logo}
                            alt="Lockr"
                            className="w-10 h-10 object-contain drop-shadow-[0_0_10px_rgba(91,230,240,0.5)]"
                        />
                        <span
                            className="text-3xl font-bold text-white tracking-tight font-display"
                        >
                            Lock<span className="text-aurora">r</span>
                        </span>
                    </div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-aurora/60">
                        Coffre-fort numérique
                    </p>
                </div>

                {/* Titre */}
                <h2
                    className="text-xl font-bold text-white text-center mb-6 font-display"
                >
                    Créer un compte
                </h2>

                {/* Erreur globale API */}
                {errorMessage && (
                    <div className="mb-5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                        {errorMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit(handleForm)} className="flex flex-col gap-5">
                    {/* Prénom + Nom */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-semibold uppercase tracking-[0.28em] text-aurora/60">
                                Prénom
                            </label>
                            <input
                                type="text"
                                placeholder="Jean"
                                autoComplete="given-name"
                                className={`w-full rounded-xl px-4 py-3 bg-white/3 border text-white text-sm placeholder-gray-600 focus:outline-none transition-all duration-200 ${
                                    errors.firstName
                                        ? "border-red-500/50 focus:border-red-400"
                                        : "border-aurora/15 focus:border-aurora/40"
                                }`}
                                {...register("firstName", { required: "Requis" })}
                            />
                            {errors.firstName && (
                                <span className="text-[11px] text-red-400">{errors.firstName.message}</span>
                            )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-semibold uppercase tracking-[0.28em] text-aurora/60">
                                Nom
                            </label>
                            <input
                                type="text"
                                placeholder="Dupont"
                                autoComplete="family-name"
                                className={`w-full rounded-xl px-4 py-3 bg-white/3 border text-white text-sm placeholder-gray-600 focus:outline-none transition-all duration-200 ${
                                    errors.lastName
                                        ? "border-red-500/50 focus:border-red-400"
                                        : "border-aurora/15 focus:border-aurora/40"
                                }`}
                                {...register("lastName", { required: "Requis" })}
                            />
                            {errors.lastName && (
                                <span className="text-[11px] text-red-400">{errors.lastName.message}</span>
                            )}
                        </div>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-semibold uppercase tracking-[0.28em] text-aurora/60">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="vous@exemple.com"
                            autoComplete="email"
                            className={`w-full rounded-xl px-4 py-3 bg-white/3 border text-white text-sm placeholder-gray-600 focus:outline-none transition-all duration-200 ${
                                errors.email
                                    ? "border-red-500/50 focus:border-red-400"
                                    : "border-aurora/15 focus:border-aurora/40"
                            }`}
                            {...register("email", { required: "L'email est requis" })}
                        />
                        {errors.email && (
                            <span className="text-[11px] text-red-400">{errors.email.message}</span>
                        )}
                    </div>

                    {/* Mot de passe */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-semibold uppercase tracking-[0.28em] text-aurora/60">
                            Mot de passe
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                autoComplete="new-password"
                                className={`w-full rounded-xl px-4 py-3 pr-11 bg-white/3 border text-white text-sm placeholder-gray-600 focus:outline-none transition-all duration-200 ${
                                    errors.password
                                        ? "border-red-500/50 focus:border-red-400"
                                        : "border-aurora/15 focus:border-aurora/40"
                                }`}
                                {...register("password", {
                                    required: "Le mot de passe est requis",
                                    minLength: { value: 8, message: "8 caractères minimum" },
                                })}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((v) => !v)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-aurora transition-colors duration-200"
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                        {errors.password && (
                            <span className="text-[11px] text-red-400">{errors.password.message}</span>
                        )}
                        {/* Barre de force */}
                        {passwordValue && (
                            <div className="mt-1 space-y-1">
                                <div className="w-full h-1 rounded-full bg-white/6 overflow-hidden">
                                    <div
                                        className="h-full rounded-full transition-all duration-300"
                                        style={{ width: `${strength.val}%`, backgroundColor: strength.color }}
                                    />
                                </div>
                                <div className="flex justify-between text-[10px] uppercase font-semibold opacity-60">
                                    <span className="text-gray-500">Force</span>
                                    <span style={{ color: strength.color }}>{strength.label}</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Confirmer mot de passe */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-semibold uppercase tracking-[0.28em] text-aurora/60">
                            Confirmer le mot de passe
                        </label>
                        <div className="relative">
                            <input
                                type={showConfirm ? "text" : "password"}
                                placeholder="••••••••"
                                autoComplete="new-password"
                                className={`w-full rounded-xl px-4 py-3 pr-11 bg-white/3 border text-white text-sm placeholder-gray-600 focus:outline-none transition-all duration-200 ${
                                    errors.confirmPassword
                                        ? "border-red-500/50 focus:border-red-400"
                                        : "border-aurora/15 focus:border-aurora/40"
                                }`}
                                {...register("confirmPassword", {
                                    required: "La confirmation est requise",
                                    validate: (val) =>
                                        val === passwordValue || "Les mots de passe ne correspondent pas",
                                })}
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirm((v) => !v)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-aurora transition-colors duration-200"
                            >
                                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                        {errors.confirmPassword && (
                            <span className="text-[11px] text-red-400">{errors.confirmPassword.message}</span>
                        )}
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full rounded-xl py-3 bg-aurora text-black text-sm font-bold hover:bg-aurora/80 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-1 font-display"
                    >
                        {isLoading ? "Création…" : "Créer mon compte"}
                    </button>
                </form>

                {/* Séparateur */}
                <div className="flex items-center gap-3 my-6">
                    <div className="flex-1 h-px bg-white/6" />
                    <span className="text-[10px] uppercase tracking-widest text-gray-600">ou</span>
                    <div className="flex-1 h-px bg-white/6" />
                </div>

                {/* Lien connexion */}
                <p className="text-center text-sm text-gray-500">
                    Déjà un compte ?{" "}
                    <Link
                        to="/signin"
                        className="text-aurora/70 hover:text-aurora font-semibold transition-colors duration-200"
                    >
                        Se connecter
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
