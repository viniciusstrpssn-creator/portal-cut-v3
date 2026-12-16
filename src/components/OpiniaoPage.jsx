import { useState, useMemo } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, PenTool, Search } from 'lucide-react';
import { artigosOpiniao } from '../data/portalData';

export default function OpiniaoPage({ onBack, onOpenArticle }) {
  const [selectedType, setSelectedType] = useState('Todos');
  const [query, setQuery] = useState('');

  const types = useMemo(() => {
    const list = Array.from(new Set(artigosOpiniao.map((a) => a.category)));
    return ['Todos', ...list];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return artigosOpiniao.filter((art) => {
      const matchType = selectedType === 'Todos' || art.category === selectedType;
      const matchQuery =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.author.toLowerCase().includes(q) ||
        art.authorRole.toLowerCase().includes(q);
      return matchType && matchQuery;
    });
  }, [selectedType, query]);

  return (
    <main className="w-full page-gutter py-7">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-gray-200/90 dark:border-zinc-800">
        <nav aria-label="Navegação estrutural" className="flex items-center gap-2 text-xs text-gray-500 dark:text-zinc-400">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-cut-red dark:text-red-400 font-semibold hover:underline cursor-pointer"
          >
            <ArrowLeft size={14} /> Início
          </button>
          <ChevronRight size={13} className="text-gray-400" />
          <span className="uppercase tracking-wider font-semibold text-gray-700 dark:text-zinc-300">Artigos</span>
        </nav>
        <span className="text-xs text-gray-500 dark:text-zinc-400 font-medium">
          {filtered.length} {filtered.length === 1 ? 'publicação' : 'publicações'}
        </span>
      </div>

      {/* Cabeçalho */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-cut-red text-xs font-semibold uppercase tracking-wider mb-1">
            <PenTool size={15} /> Caderno de Debate
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 dark:text-white">
            Artigos
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-zinc-400 mt-1">
            Colunas, análises e pontos de vista de lideranças sindicais e especialistas.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por autor ou assunto..."
            aria-label="Buscar artigos"
            className="w-full bg-white dark:bg-[#181A20] border border-gray-200 dark:border-zinc-700 rounded-full pl-9 pr-4 py-2 text-xs font-medium text-gray-800 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-cut-red/30 focus:border-cut-red"
          />
        </div>
      </div>

      {/* Filtros */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => setSelectedType(t)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              selectedType === t
                ? 'bg-cut-red text-white shadow-sm'
                : 'bg-white dark:bg-[#181A20] text-gray-600 dark:text-zinc-300 border border-gray-200 dark:border-zinc-700 hover:border-cut-red hover:text-cut-red dark:hover:text-red-400'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Lista de Artigos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((art) => (
          <article
            key={art.id}
            onClick={() => onOpenArticle(art)}
            className="group cursor-pointer bg-white dark:bg-[#181A20] rounded-3xl border border-gray-200/80 dark:border-zinc-800 hover:border-cut-red/50 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-full ${art.avatarColor} text-white font-display font-bold text-sm flex items-center justify-center shrink-0 shadow-sm`}
                  >
                    {art.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900 dark:text-zinc-100">{art.author}</div>
                    <div className="text-xs text-gray-500 dark:text-zinc-400">{art.authorRole}</div>
                  </div>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/50 text-cut-red dark:text-red-400 border border-red-100 dark:border-red-900/50 shrink-0">
                  {art.category}
                </span>
              </div>

              <h2 className="font-serif font-semibold text-xl text-gray-900 dark:text-zinc-100 group-hover:text-cut-red dark:group-hover:text-red-400 transition-colors leading-snug mb-3">
                “{art.title}”
              </h2>

              <p className="text-xs sm:text-sm text-gray-600 dark:text-zinc-300 leading-relaxed line-clamp-3">
                {art.text}
              </p>
            </div>

            <div className="mt-5 pt-3.5 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between text-xs font-semibold text-cut-red dark:text-red-400">
              <span className="text-gray-400 dark:text-zinc-500 font-normal">{art.publishedAt} • {art.readTime}</span>
              <span className="inline-flex items-center gap-1">
                Ler artigo completo <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
