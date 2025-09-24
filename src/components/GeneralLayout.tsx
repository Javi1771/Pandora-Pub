"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/router";
import Cookies from "js-cookie";
import { createPortal } from "react-dom";
import {
  FaStethoscope,
  FaUserMd,
  FaBriefcaseMedical,
  FaHeartbeat,
  FaCapsules,
  FaChartLine,
  FaLaptopMedical,
  FaBars,
  FaTimes,
  FaChevronRight,
} from "react-icons/fa";

/** ================== Menús por rol (filtrados) ================== */
type MenuOption = { name: string; path: string };
type MenuGroup = { title: string; icon: React.ReactNode; options: MenuOption[] };

const ALL_GROUPS: Record<string, MenuGroup> = {
  Consultas: {
    title: "Consultas",
    icon: <FaStethoscope className="text-sky-500" />,
    options: [
      { name: "Signos Vitales", path: "/consultas/signos-vitales" },
      { name: "Diagnostico", path: "/consultas/diagnostico" },
    ],
  },
  Especialista: {
    title: "Especialista",
    icon: <FaUserMd className="text-indigo-500" />,
    options: [{ name: "Consulta Especialista", path: "/especialista/consulta-especialista" }],
  },
  Catalogos: {
    title: "Catálogos",
    icon: <FaBriefcaseMedical className="text-fuchsia-500" />,
    options: [
      { name: "Beneficiarios", path: "/catalogos/beneficiarios" },
      { name: "Especialidades", path: "/catalogos/especialidades" },
      { name: "Enfermedades Cronicas", path: "/catalogos/enfermedades-cronicas" },
      { name: "Usuarios y Proveedores", path: "/catalogos/usuarios-y-proveedores" },
      { name: "Historial Incapacidades Completo", path: "/catalogos/historial-incapacidades-completo" },
      { name: "Estudios", path: "/catalogos/estudios" },
    ],
  },
  Capturas: {
    title: "Capturas",
    icon: <FaHeartbeat className="text-rose-500" />,
    options: [
      { name: "Pases a Especialidades", path: "/capturas/pases-a-especialidades" },
      { name: "Surtimientos", path: "/capturas/surtimientos" },
      { name: "Orden de Estudio de Laboratorio", path: "/capturas/orden-de-estudio-de-laboratorio" },
      { name: "Incapacidades", path: "/capturas/incapacidades" },
      { name: "Costos", path: "/capturas/costos" },
      { name: "Cancelaciones", path: "/capturas/cancelaciones" },
    ],
  },
  Reportes: {
    title: "Reportes",
    icon: <FaChartLine className="text-violet-500" />,
    options: [
      { name: "Incapacidades", path: "/reportes/incapacidades" },
      { name: "Beneficiarios Activos", path: "/reportes/beneficiarios-activos" },
      { name: "Reportes OIC", path: "/reportes/oic" },
    ],
  },
  Farmacia: {
    title: "Farmacia",
    icon: <FaCapsules className="text-teal-500" />,
    options: [
      { name: "Medicamentos", path: "/farmacia/medicamentos" },
      { name: "Farmacia Surtimientos", path: "/farmacia/farmacia-surtimientos" },
      { name: "Alertas de Stock", path: "/farmacia/alertas-de-stock" },
      { name: "Unidades de Medida", path: "/farmacia/unidades-de-medida" },
      { name: "Recetas Pendientes", path: "/farmacia/recetas-pendientes" },
    ],
  },
  Dashboard: {
    title: "Dashboard",
    icon: <FaLaptopMedical className="text-sky-500" />,
    options: [{ name: "Actividades", path: "/dashboard/actividades" }],
  },
  CIE: {
    title: "CIE",
    icon: <FaHeartbeat className="text-rose-500" />,
    options: [{ name: "Obtener CIE11", path: "/CIE/icd11" }],
  },
};

const ROLE_GROUPS: Record<string, Array<keyof typeof ALL_GROUPS>> = {
  "6": ["Consultas", "Especialista", "Catalogos", "Capturas", "Reportes", "Farmacia"],
  "1": ["Consultas", "Capturas"],
  "2": ["Consultas"],
  "3": ["Capturas"],
  "8": ["Catalogos", "Reportes"],
  "9": ["Farmacia"],
  "10": ["Consultas", "Capturas", "Farmacia", "Catalogos", "Reportes", "Dashboard"],
  "11": ["Especialista", "Capturas"],
};

/** ================== Drawer móvil (portal) ================== */
function Drawer({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const nodeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = document.createElement("div");
    document.body.appendChild(el);
    nodeRef.current = el;
    setMounted(true);
    return () => {
      if (nodeRef.current) document.body.removeChild(nodeRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!mounted || !nodeRef.current || !open) return null;

  return createPortal(
    <>
      <div className="fixed inset-0 z-[1000] bg-slate-900/30 backdrop-blur-[1px]" onClick={onClose} />
      <aside
        className="thin-scroll fixed z-[1001] top-0 left-0 bottom-0 w-[82vw] max-w-[340px] bg-white shadow-2xl ring-1 ring-slate-200 p-4 overflow-y-auto"
        role="dialog"
        aria-label="Navegación"
      >
        {children}
      </aside>
    </>,
    nodeRef.current
  );
}

/** ================== Layout General (claro + pastel) ================== */
const LayoutGeneral: React.FC<React.PropsWithChildren> = ({ children }) => {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const rol = Cookies.get("rol") || null;

  const groups: MenuGroup[] = useMemo(() => {
    const keys = (rol && ROLE_GROUPS[rol]) || [];
    return keys.map((k) => ALL_GROUPS[k]);
  }, [rol]);

  const isActive = (path: string) =>
    router.pathname === path || router.pathname.startsWith(path + "/");

  const go = (path: string) => {
    router.replace(path);
    setMobileOpen(false);
  };

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-gradient-to-br from-white via-sky-50 to-indigo-50 text-slate-800">
      {/* Header */}
      <header className="appHeader sticky top-0 z-40 flex items-center justify-between px-4 sm:px-6 py-3 bg-white/80 backdrop-blur-xl border-b border-slate-200">
        <div className="flex items-center gap-3">
          <button
            className="md:hidden p-2 rounded-xl bg-white shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-indigo-300"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir navegación"
          >
            <FaBars className="text-xl" />
          </button>
          <button
            onClick={() => router.replace("/")}
            aria-label="Inicio"
            className="text-[clamp(16px,3.2vw,20px)] font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-indigo-700"
          >
            PANDORA Dashboard
          </button>
        </div>

        <button
          onClick={() => {
            Cookies.remove("token");
            Cookies.remove("rol");
            router.replace("/");
          }}
          className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-rose-400 to-pink-400 text-white hover:brightness-110 shadow"
        >
          <FaTimes />
          <span className="hidden sm:inline text-sm font-semibold">Cerrar sesión</span>
        </button>
      </header>

      {/* Cuerpo scrollable propio */}
      <div className="flex-1 min-h-0 flex">
        {/* Sidebar (desktop) */}
        <aside className="hidden md:flex flex-col w-72 shrink-0 bg-white/70 backdrop-blur-xl border-r border-slate-200">
          <nav className="thin-scroll flex-1 overflow-y-auto p-4 space-y-4">
            {groups.map((g, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-100 bg-gradient-to-br from-white to-slate-50 shadow-sm"
              >
                <div className="flex items-center gap-2 px-4 pt-4">
                  <div className="text-lg">{g.icon}</div>
                  <h3 className="font-semibold text-slate-900">{g.title}</h3>
                </div>
                <ul className="p-2">
                  {g.options.map((opt, j) => (
                    <li key={j} className="mt-1">
                      <button
                        onClick={() => go(opt.path)}
                        className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-xl ring-1 transition
                          ${
                            isActive(opt.path)
                              ? "bg-gradient-to-r from-sky-100 to-indigo-100 ring-indigo-200 text-slate-900"
                              : "bg-white ring-slate-200 hover:bg-slate-50"
                          }`}
                        aria-current={isActive(opt.path) ? "page" : undefined}
                      >
                        <span className="text-[13px]">{opt.name}</span>
                        <FaChevronRight className="opacity-50" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        {/* Drawer móvil */}
        <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)}>
          <div className="flex items-center justify-between mb-3">
            <span className="font-bold text-slate-900">Menú</span>
            <button
              className="p-2 rounded-xl hover:bg-slate-100"
              onClick={() => setMobileOpen(false)}
              aria-label="Cerrar"
            >
              <FaTimes />
            </button>
          </div>
          <nav className="space-y-3">
            {groups.map((g, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 bg-white">
                <div className="flex items-center gap-2 px-3 py-2">
                  <div className="text-lg">{g.icon}</div>
                  <h3 className="font-semibold">{g.title}</h3>
                </div>
                <ul className="px-2 pb-2">
                  {g.options.map((opt, j) => (
                    <li key={j} className="mt-1">
                      <button
                        onClick={() => go(opt.path)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-[13px] ring-1 transition
                          ${
                            isActive(opt.path)
                              ? "bg-sky-100 ring-sky-200"
                              : "bg-white ring-slate-200 hover:bg-slate-50"
                          }`}
                        aria-current={isActive(opt.path) ? "page" : undefined}
                      >
                        {opt.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </Drawer>

        {/* Contenido con scroll propio y halo sutil */}
        <main className="thin-scroll flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 relative">
          {/* Auroras suaves */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute top-10 left-8 w-56 h-56 bg-sky-300/20 blur-3xl rounded-full" />
            <div className="absolute top-1/2 -right-10 w-64 h-64 bg-indigo-300/20 blur-3xl rounded-full" />
          </div>

          {/* Wrapper opcional con borde suave */}
          <div className="mx-auto max-w-7xl">
            <div className="rounded-3xl border border-slate-200/70 bg-white/70 backdrop-blur p-4 sm:p-6 shadow-[0_10px_30px_-15px_rgba(2,6,23,0.15)]">
              {children}
            </div>
          </div>
        </main>
      </div>

      {/* estilos locales (NO globales) */}
      <style jsx>{`
        /* Header con línea degradada sutil */
        .appHeader {
          position: sticky;
        }
        .appHeader::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: -1px;
          height: 2px;
          background: linear-gradient(90deg, rgba(56,189,248,0.25), rgba(99,102,241,0.25));
          pointer-events: none;
        }

        /* Scrollbar delgada y discreta (scoped al componente) */
        .thin-scroll {
          scrollbar-width: thin;              /* Firefox */
          scrollbar-color: rgba(100,116,139,0.35) transparent;
        }
        .thin-scroll::-webkit-scrollbar {
          width: 6px;                         /* Chrome/Edge/Safari */
          height: 6px;
        }
        .thin-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .thin-scroll::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, rgba(56,189,248,0.35), rgba(99,102,241,0.35));
          border-radius: 9999px;
        }
        .thin-scroll::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, rgba(56,189,248,0.5), rgba(99,102,241,0.5));
        }
      `}</style>
    </div>
  );
};

export default LayoutGeneral;
