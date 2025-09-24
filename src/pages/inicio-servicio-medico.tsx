// src/pages/inincio-servicio-medico.tsx
"use client";

import React from "react";
import Image from "next/image";
import AuthGuard from "../components/AuthGuard";

const Home = () => {
  return (
    <AuthGuard>
      {/* Fondo completo con degradados y blobs */}
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-white via-sky-50 to-indigo-50 text-slate-800">
        {/* Blobs suaves */}
        <div aria-hidden className="pointer-events-none absolute -top-32 -left-28 w-[70vmin] h-[70vmin] bg-sky-300/25 blur-3xl rounded-full" />
        <div aria-hidden className="pointer-events-none absolute bottom-[-20%] right-[-15%] w-[80vmin] h-[80vmin] bg-indigo-300/25 blur-3xl rounded-full" />
        <div aria-hidden className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[55vmin] h-[55vmin] bg-purple-300/20 blur-2xl rounded-full" />

        {/* Círculo decorativo */}
        <div aria-hidden className="absolute inset-0">
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-gradient-to-br from-indigo-500/10 to-fuchsia-500/10 blur-xl" />
          <div className="absolute -left-16 bottom-10 w-60 h-60 rounded-full bg-gradient-to-tl from-sky-400/10 to-cyan-400/10 blur-xl" />
        </div>

        <main className="relative mx-auto max-w-7xl px-6 py-12 sm:py-16 md:py-24">
          {/* Cabecera de bienvenida */}
          <section className="text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 backdrop-blur border border-slate-200 text-xs sm:text-sm text-sky-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-sky-500 animate-pulse" />
              Nuevo lanzamiento
            </div>

            <h1 className="mt-6 text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
              Bienvenid@ a{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-600 via-indigo-600 to-fuchsia-600">
                Pandora 2.0
              </span>
            </h1>

            <p className="mt-4 text-slate-600 text-base sm:text-lg max-w-3xl mx-auto">
              Mejorado, optimizado y <span className="font-semibold">fusionado con ControlMed</span> para
              una experiencia más rápida, clara y potente en la gestión de salud.
            </p>

            {/* Chips de atributos */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white/80 backdrop-blur border border-slate-200 text-sm text-slate-700">
                Rendimiento superior
              </span>
              <span className="px-3 py-1 rounded-full bg-white/80 backdrop-blur border border-slate-200 text-sm text-slate-700">
                Interfaz cristal
              </span>
              <span className="px-3 py-1 rounded-full bg-white/80 backdrop-blur border border-slate-200 text-sm text-slate-700">
                Flujo unificado
              </span>
            </div>
          </section>

          {/* Tarjetas de logo (doble) */}
          <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Placeholder con X grande */}
            <div className="group relative rounded-3xl border border-slate-200/70 bg-white/60 backdrop-blur-xl p-6 shadow-sm hover:shadow-lg transition-all">
              <div className="absolute inset-0 rounded-3xl pointer-events-none bg-gradient-to-br from-sky-400/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="aspect-square w-full rounded-2xl grid place-items-center ring-1 ring-slate-200 bg-white/80 overflow-hidden">
                <span className="text-7xl md:text-8xl font-black text-slate-300 select-none">×</span>
              </div>
              <div className="mt-4 text-center">
                <h3 className="font-semibold text-slate-800">Logo de Pandora (placeholder)</h3>
                <p className="text-sm text-slate-500">Se mostrará aquí hasta que lo reemplaces.</p>
              </div>
            </div>

            {/* Logo real (temporal) mostrado dos veces en total: esta es la segunda tarjeta */}
            <div className="group relative rounded-3xl border border-slate-200/70 bg-white/60 backdrop-blur-xl p-6 shadow-sm hover:shadow-lg transition-all">
              <div className="absolute inset-0 rounded-3xl pointer-events-none bg-gradient-to-br from-fuchsia-400/10 to-sky-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="aspect-square w-full rounded-2xl grid place-items-center ring-1 ring-slate-200 bg-white/80 overflow-hidden">
                <Image
                  src="/logo_pandora.png" // cámbialo por la ruta real cuando lo tengas
                  alt="Logo de Pandora"
                  width={320}
                  height={320}
                  className="object-contain p-8"
                  priority
                />
              </div>
              <div className="mt-4 text-center">
                <h3 className="font-semibold text-slate-800">Pandora 2.0</h3>
                <p className="text-sm text-slate-500">Logo temporal (luego se reemplaza por el oficial).</p>
              </div>
            </div>
          </section>

          {/* Tarjeta informativa */}
          <section className="mt-10">
            <div className="rounded-3xl border border-slate-200/70 bg-white/70 backdrop-blur p-6 md:p-8 shadow-sm">
              <div className="grid sm:grid-cols-3 gap-6">
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wide text-slate-500">Módulos Unificados</p>
                  <p className="text-slate-700 text-sm">
                    Agenda, consultas, farmacia e informes en un solo flujo.
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wide text-slate-500">Experiencia</p>
                  <p className="text-slate-700 text-sm">
                    Diseño limpio, pastel, con vidrio y microanimaciones sutiles.
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wide text-slate-500">Accesos</p>
                  <p className="text-slate-700 text-sm">
                    La navegación y permisos se gestionan desde el layout.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="relative px-6 pb-8 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Pandora 2.0 · Integrado con ControlMed
        </footer>
      </div>
    </AuthGuard>
  );
};

export default Home;
