// /pages/icd11.jsx
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaSearch, FaLanguage, FaBook, FaExternalLinkAlt, FaTimesCircle } from "react-icons/fa";
import { FiLoader, FiAlertCircle, FiCheckCircle } from "react-icons/fi";

export default function Icd11SearchPage() {
  const [q, setQ] = useState("");
  const [lang, setLang] = useState(process.env.NEXT_PUBLIC_ICD11_LANG || "es");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [meta, setMeta] = useState(null);
  const [err, setErr] = useState("");

  // Función para manejar cambios en el input de búsqueda
  const handleInputChange = (e) => {
    const value = e.target.value;
    setQ(value);
    
    // Si el input está vacío, limpiar resultados y metadatos
    if (!value.trim()) {
      setResults([]);
      setMeta(null);
      setErr("");
    }
  };

  async function doSearch(e) {
    e?.preventDefault?.();
    setErr("");
    setResults([]);
    if (!q.trim()) return;

    setLoading(true);
    try {
      const term = q.trim().toLocaleLowerCase("es");
      const url = new URL("/api/CIE-11/search", window.location.origin);
      url.searchParams.set("q", term);
      if (lang) url.searchParams.set("lang", lang);

      const r = await fetch(url);
      const data = await r.json();
      if (!r.ok) throw new Error(data?.detail || data?.error || r.statusText);

      setResults(data.results || []);
      setMeta({ count: data.count, release: data.release, linearization: data.linearization });
    } catch (e2) {
      setErr(String(e2.message || e2));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setQ("diabetes");
  }, []);

  const clearSearch = () => {
    setQ("");
    setResults([]);
    setMeta(null);
    setErr("");
  };

  return (
    <div className="min-h-[100svh] bg-gradient-to-br from-indigo-50 via-purple-50 to-indigo-100 overflow-x-hidden pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto w-full max-w-screen-2xl px-3 sm:px-4 lg:px-6 py-6 md:py-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent mb-3">
            🏥 Buscador CIE-11
          </h1>
          <p className="text-gray-600 text-lg sm:text-xl max-w-2xl mx-auto">
            Clasificación Internacional de Enfermedades · Resultados en{" "}
            <span className="font-semibold text-indigo-600">
              {lang === 'es' ? 'Español' : 'English'}
            </span>
          </p>
        </motion.div>

        {/* Buscador */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-8"
        >
          <div className="px-4 sm:px-5 md:px-6 py-3.5 sm:py-4 bg-gradient-to-r from-indigo-600 to-purple-600">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base sm:text-lg md:text-xl font-bold text-white flex items-center gap-2 min-w-0">
                <FaSearch />
                <span className="truncate">Buscar diagnóstico</span>
              </h2>
            </div>
          </div>

          <div className="p-4 sm:p-5 md:p-6">
            <form onSubmit={doSearch} className="space-y-4">
              {/* Campo de búsqueda */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FaSearch className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={q}
                  onChange={handleInputChange}
                  placeholder="Buscar diagnóstico (ej: diabetes, hipertensión, covid)"
                  className="w-full pl-12 pr-12 py-4 text-base border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-gray-50 focus:bg-white"
                />
                {q && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center"
                  >
                    <FaTimesCircle className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
                  </button>
                )}
              </div>

              {/* Controles */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex items-center gap-2">
                  <FaLanguage className="text-gray-500" />
                  <select
                    value={lang}
                    onChange={(e) => setLang(e.target.value)}
                    className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-gray-50 focus:bg-white text-gray-700 font-medium min-w-[120px]"
                  >
                    <option value="es">🇪🇸 Español</option>
                    <option value="en">🇬🇧 English</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading || !q.trim()}
                  className={`flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-semibold text-white transition-all duration-200 ${
                    loading || !q.trim()
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  } sm:ml-auto`}
                >
                  {loading ? (
                    <>
                      <FiLoader className="animate-spin" />
                      Buscando...
                    </>
                  ) : (
                    <>
                      <FaSearch />
                      Buscar
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Error */}
        {err && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl border border-red-200 overflow-hidden mb-8"
          >
            <div className="px-4 sm:px-5 md:px-6 py-3.5 sm:py-4 bg-gradient-to-r from-red-500 to-red-600">
              <div className="flex items-center gap-2 text-white">
                <FiAlertCircle />
                <span className="font-semibold">Error en la búsqueda</span>
              </div>
            </div>
            <div className="p-4 sm:p-5 md:p-6">
              <p className="text-gray-700">{err}</p>
            </div>
          </motion.div>
        )}

        {/* Metadatos */}
        {meta && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
          >
            {[
              { icon: <FiCheckCircle />, label: "Resultados", value: meta.count, color: "from-emerald-500 to-emerald-600" },
              { icon: <FaBook />, label: "Release", value: meta.release, color: "from-cyan-500 to-cyan-600" },
              { icon: <FaSearch />, label: "Linearización", value: meta.linearization, color: "from-purple-500 to-purple-600" },
            ].map(({ icon, label, value, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`relative overflow-hidden rounded-2xl p-4 sm:p-5 text-white shadow-xl bg-gradient-to-br ${color}`}
              >
                <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full" />
                <div className="absolute -right-12 -bottom-10 w-32 h-32 bg-white/5 rounded-full" />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{icon}</span>
                    <span className="font-semibold">{label}</span>
                  </div>
                  <div className="text-lg font-bold truncate">{value}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Resultados */}
        {results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
          >
            <div className="px-4 sm:px-5 md:px-6 py-3.5 sm:py-4 bg-gradient-to-r from-cyan-600 to-teal-600">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base sm:text-lg md:text-xl font-bold text-white flex items-center gap-2 min-w-0">
                  <FaBook />
                  <span className="truncate">Resultados de búsqueda</span>
                </h2>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white whitespace-nowrap">
                  {results.length} códigos
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-5 md:p-6">
              <div className="space-y-4">
                {results.map((result, index) => (
                  <motion.div
                    key={result.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-gradient-to-br from-white to-indigo-50 rounded-2xl border border-indigo-100 p-4 sm:p-5 shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                      {/* Código */}
                      {result.code && (
                        <div className="shrink-0">
                          <span className="inline-block px-3 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm rounded-full">
                            {result.code}
                          </span>
                        </div>
                      )}

                      {/* Contenido */}
                      <div className="min-w-0 flex-1">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2 leading-tight">
                          {result.title || result.id}
                        </h3>

                        {/* Enlace */}
                        {result.uri && (
                          <div className="mb-3">
                            <a
                              href={result.uri}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
                            >
                              <FaExternalLinkAlt className="text-sm" />
                              Ver en WHO ICD-11
                            </a>
                          </div>
                        )}

                        {/* Coincidencias */}
                        {result.matchingPhrases?.length > 0 && (
                          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 rounded-xl p-3">
                            <div className="flex items-start gap-2">
                              <FaSearch className="text-indigo-500 mt-0.5 shrink-0" />
                              <div>
                                <span className="font-semibold text-gray-700 text-sm">Coincidencias:</span>
                                <div className="flex flex-wrap gap-2 mt-1">
                                  {result.matchingPhrases.map((phrase, i) => (
                                    <span
                                      key={i}
                                      className="inline-block px-2 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-md font-medium"
                                    >
                                      {phrase}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Estado vacío */}
        {results.length === 0 && !loading && !err && q && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
          >
            <div className="p-8 sm:p-12 text-center">
              <div className="text-6xl mb-4 opacity-50">🔍</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">No se encontraron resultados</h3>
              <p className="text-gray-600">Intenta con otros términos de búsqueda o verifica la ortografía.</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}