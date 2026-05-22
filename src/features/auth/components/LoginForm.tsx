import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export function LoginForm() {
  const navigate = useNavigate();
  const { login, isLoading, error, clearError } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    return () => clearError();
  }, [clearError]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError(null);
    clearError();

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      setValidationError("El correo y la contraseña son obligatorios.");
      return;
    }

    try {
      await login({ email: trimmedEmail, password: trimmedPassword });
      navigate("/workspace", { replace: true });
    } catch {
      // The context already exposes `error`; no additional handling is required here.
    }
  }

  const displayError = validationError ?? error;

  return (
    <div className="w-full max-w-md bg-[#1a1d27] border border-[#2a2d3e] rounded-[12px] p-8 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-[#f0f2f8]">
          Project Manager
        </h1>
        <p className="mt-10 text-sm text-[#8b92a5]">
          Accede a tu espacio de trabajo y gestiona tus proyectos.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="email" className="block mb-1.5 text-[13px] text-[#8b92a5] font-medium">
            Correo electrónico
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setValidationError(null);
            }}
            disabled={isLoading}
            placeholder="test@software-colombia.com"
            className="w-full bg-[#0f1117] border border-[#2a2d3e] text-[#f0f2f8] rounded-[6px] px-4 py-2.5 text-sm focus:border-[#4f6ef7] focus:ring-1 focus:ring-[#4f6ef7] transition-all outline-none"
          />
        </div>

        <div>
          <label htmlFor="password" className="block mb-1.5 text-[13px] text-[#8b92a5] font-medium">
            Contraseña
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setValidationError(null);
            }}
            disabled={isLoading}
            placeholder="••••••••"
            className="w-full bg-[#0f1117] border border-[#2a2d3e] text-[#f0f2f8] rounded-[6px] px-4 py-2.5 text-sm focus:border-[#4f6ef7] focus:ring-1 focus:ring-[#4f6ef7] transition-all outline-none"
          />
        </div>

        {displayError && (
          <div role="alert" className="bg-[#ef4444]/10 border border-[#ef4444]/20 text-[#ef4444] text-xs py-2 px-3 rounded">
            {displayError}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center gap-2 bg-[#4f6ef7] hover:bg-[#6b84f8] text-white font-semibold rounded-[6px] py-2.5 transition-colors duration-200"
        >
          {isLoading ? (
            <>
              <span
                className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                aria-hidden
              />
              Cargando...
            </>
          ) : (
            "Ingresar"
          )}
        </button>
      </form>

      <p className="mt-10 border-t border-[#2a2d3e] pt-6 text-center text-[12px] text-[#4a5068]">
        <span className="font-semibold">Usuario de prueba:</span>
        <br />
        test@software-colombia.com / admin123
      </p>
    </div>
  );
}
