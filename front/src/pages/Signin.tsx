import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import axios from "axios";
import Logo from "../assets/images/logo.png";
import { AuthApi } from "../api/auth.api";
import { useAuthStore } from "../stores/useAuthStore";
import { useToastStore } from "../stores/useToastStore";
import { useHydrateUser } from "../hooks/useHydrateUser";

interface ISigninInput {
    email: string;
    password: string;
}

const Signin = () => {
    const navigate = useNavigate();
    const setAccessToken = useAuthStore((state) => state.setAccessToken);
    const addToast = useToastStore((s) => s.addToast);
    const { hydrateUser } = useHydrateUser();
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ISigninInput>();

    const onSubmit: SubmitHandler<ISigninInput> = async (formData) => {
        try {
            const response = await AuthApi.signin({
                email: formData.email,
                password: formData.password,
            });
            const { accessToken } = response.data;
            setAccessToken(accessToken);
            await hydrateUser();
            navigate("/dashboard");
        } catch (error: unknown) {
            const message = axios.isAxiosError(error)
                ? error.response?.data?.message || "Identifiants invalides"
                : "Identifiants invalides";
            addToast(message, "error");
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center bg-surface-primary overflow-hidden p-4">
            {/* Blobs décoratifs */}
            <div className="pointer-events-none absolute -top-40 -left-40 h-125 w-125 rounded-full bg-aurora/6 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-40 -right-40 h-100 w-100 rounded-full bg-aurora/4 blur-3xl" />

            {/* Card glassmorphism */}
            <div
                className="relative z-10 w-full max-w-105 rounded-[22px] border border-white/9 backdrop-blur-xl px-8 py-10"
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

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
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
                                autoComplete="current-password"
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
                    </div>

                    {/* Mot de passe oublié */}
                    <div className="-mt-2 text-right">
                        <button
                            type="button"
                            onClick={() => addToast("Fonctionnalité disponible prochainement.", "info")}
                            className="text-[11px] text-aurora/50 hover:text-aurora/80 transition-colors duration-200"
                        >
                            Mot de passe oublié ?
                        </button>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full rounded-xl py-3 bg-aurora text-black text-sm font-bold hover:bg-aurora/80 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-1 font-display"
                    >
                        {isSubmitting ? "Connexion…" : "Se connecter"}
                    </button>
                </form>

                {/* Séparateur */}
                <div className="flex items-center gap-3 my-6">
                    <div className="flex-1 h-px bg-white/6" />
                    <span className="text-[10px] uppercase tracking-widest text-gray-600">ou</span>
                    <div className="flex-1 h-px bg-white/6" />
                </div>

                {/* Lien inscription */}
                <p className="text-center text-sm text-gray-500">
                    Pas encore de compte ?{" "}
                    <Link
                        to="/signup"
                        className="text-aurora/70 hover:text-aurora font-semibold transition-colors duration-200"
                    >
                        S'inscrire
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Signin;
