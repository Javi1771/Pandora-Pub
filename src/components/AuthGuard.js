import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import PresidenteLayout from "../components/PresidenteLayout";
import LayoutGeneral from "@/components/GeneralLayout";

const AuthGuard = ({ children, user: initialUser = null }) => {
  const router = useRouter();
  const [user, setUser] = useState(initialUser);
  const [isLoading, setIsLoading] = useState(!initialUser);
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    // Si ya tengo user inicial, no refresco
    if (user) {
      setIsLoading(false);
      return;
    }

    let cancelled = false;

    const refresh = async () => {
      try {
        setIsLoading(true);
        const res = await fetch("/api/refresh", { method: "POST", credentials: "include" });
        if (!res.ok) throw new Error("No se pudo refrescar token");
        const data = await res.json();
        if (!cancelled) {
          // Asegura que el rol sea string
          setUser({ role: String(data.rol) });
          setIsLoading(false);
        }
      } catch (err) {
        console.warn("Token inválido o expirado:", err?.message || err);
        if (!cancelled) {
          setRedirecting(true);
          // Mantén el loading mientras rediriges para evitar flash sin layout
          router.replace("/login");
        }
      }
    };

    refresh();
    return () => { cancelled = true; };
  }, [user, router]);

  // Cargando o redirigiendo → pantalla de carga
  if (isLoading || redirecting) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-blue-900/90 to-blue-800/90 flex flex-col items-center justify-center">
        {/* Spinner minimalista */}
        <div className="flex space-x-4 mb-6">
          <div className="w-4 h-4 bg-[#BAE1FD] rounded-full animate-pulse-slow"></div>
          <div className="w-4 h-4 bg-[#7ECBFB] rounded-full animate-pulse-slow delay-200"></div>
          <div className="w-4 h-4 bg-[#3000A0] rounded-full animate-pulse-slow delay-400"></div>
        </div>
        <span className="text-lg text-gray-200">Cargando sesión...</span>

        <style jsx>{`
          @keyframes pulseSlow {
            0% { opacity: 0.3; transform: scale(0.9); }
            50% { opacity: 1; transform: scale(1.1); }
            100% { opacity: 0.3; transform: scale(0.9); }
          }
          .animate-pulse-slow { animation: pulseSlow 1.5s ease-in-out infinite; }
          .delay-200 { animation-delay: 0.2s; }
          .delay-400 { animation-delay: 0.4s; }
        `}</style>
      </div>
    );
  }

  // Si por alguna razón no hay user (raro porque arriba redirigimos), protege igual
  if (!user) {
    return null;
  }

  // Regla simple y robusta:
  // - Si rol === "7" → PresidenteLayout
  // - En cualquier otro caso autenticado → LayoutGeneral (así "siempre se muestra")
  if (user.role === "7") {
    return <PresidenteLayout>{children}</PresidenteLayout>;
  }

  return <LayoutGeneral>{children}</LayoutGeneral>;
};

export default AuthGuard;
