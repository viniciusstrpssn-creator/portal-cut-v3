import { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft, ArrowRight, ChevronRight, Search, Sparkles,
  Newspaper, PenTool, Film, MapPin, Layers, TrendingUp, Play
} from 'lucide-react';
import {
  allArticles,
  videosCurtos,
  estaduais,
  ramos,
  indicadoresEconomicos,
} from '../data/portalData';

const normalize = (str = '') =>
  str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

export default function BuscaPage({
  initialQuery,
  onSearchChange,
  onBack,
  onOpenArticle,
  onOpenVideo,
  onSelectEstado,
  onSelectRamo,
}) {
  const [input, setInput] = useState(initialQuery || '');
  const [filter, setFilter] = useState('todos');

  useEffect(() => {
    setInput(initialQuery || '');
  }, [initialQuery]);

  const term = normalize((initialQuery || '').trim());

  const results = useMemo(() => {
    if (!term) {
      return { materias: [], opiniao: [], videos: [], estaduais: [], ramos: [], indicadores: [] };
    }

    const seenTitles = new Set();
    const matchedArticles = allArticles.filter((a) => {
      const key = normalize(a.title);
      if (seenTitles.has(key)) return false;
      const hay = normalize(
        `${a.title} ${a.category} ${a.text || ''} ${a.author || ''} ${(a.tags || []).join(' ')}`
      );
      if (hay.includes(term)) {
        seenTitles.add(key);
        return true;
      }
      return false;
    });

    const materias = matchedArticles.filter((a) => !a.isOpinion);
    const opiniao = matchedArticles.filter((a) => a.isOpinion);

    const videos = videosCurtos
      .map((v, idx) => ({ ...v, idx }))
      .filter((v) => normalize(`${v.title} ${v.tag} ${v.caption}`).includes(term));

    const matchedEstaduais = estaduais.filter((e) =>
      normalize(`${e.uf} ${e.nome} ${e.regiao} ${e.presidente}`).includes(term)
    );

    const matchedRamos = ramos.filter((r) =>
      normalize(`${r.sigla} ${r.nome} ${r.setor} ${r.presidente}`).includes(term)
    );

    const matchedIndicadores = indicadoresEconomicos.filter((i) =>
      normalize(`${i.label} ${i.valor} ${i.var}`).includes(term)
    );

    return {
      materias,
      opiniao,
      videos,
      estaduais: matchedEstaduais,
      ramos: matchedRamos,
      indicadores: matchedIndicadores,
    };
  }, [term]);

  const totalCount =
    results.materias.length +
    results.opiniao.length +
    results.videos.length +
    results.estaduais.length +
    results.ramos.length +
    results.indicadores.length;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) onSearchChange(input.trim());
  };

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
          <span className="uppercase tracking-wider font-semibold text-gray-700 dark:text-zinc-300">Busca no Portal</span>
        </nav>
        {term && (
          <span className="text-xs text-gray-500 dark:text-zinc-400 font-medium">
            {totalCount} {totalCount === 1 ? 'resultado encontrado' : 'resultados encontrados'}
          </span>
        )}
      </div>

      {/* Caixa de Busca Principal */}
      <div className="bg-white dark:bg-[#181A20] rounded-3xl border border-gray-200/80 dark:border-zinc-800 shadow-sm p-6 sm:p-7 mb-7 transition-colors">
        <div className="flex items-center gap-2 text-cut-red text-xs font-semibold uppercase tracking-wider mb-2">
          <Sparkles size={15} /> Busca Inteligente no Portal CUT
        </div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 dark:text-white mb-4">
          {initialQuery ? `Resultados para “${initialQuery}”` : 'O que você procura no Portal CUT?'}
        </h1>

        <form onSubmit={handleSubmit} className="relative max-w-2xl">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Busque por escala 6x1, salário mínimo, Lula, SP, CNTE, democracia..."
            className="w-full bg-gray-50 dark:bg-[#20232B] border border-gray-200 dark:border-zinc-700 rounded-full pl-11 pr-28 py-3 text-sm text-gray-900 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-cut-red/30 focus:border-cut-red"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-cut-red hover:bg-cut-red-dark text-white px-5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer"
          >
            Buscar
          </button>
        </form>

        {/* Sugestões rápidas baseadas em temas reais do portal */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-gray-400 font-medium">Sugestões:</span>
          {['escala 6x1', 'Lula', 'assédio', 'tarifa zero', 'salário mínimo', 'CNTE', 'São Paulo'].map((sug) => (
            <button
              key={sug}
              type="button"
              onClick={() => onSearchChange(sug)}
              className="px-3 py-1 rounded-full bg-gray-100 dark:bg-[#20232B] hover:bg-cut-red hover:text-white text-gray-700 dark:text-zinc-300 font-medium transition-colors cursor-pointer"
            >
              {sug}
            </button>
          ))}
        </div>

        {/* Síntese real baseada apenas nos itens encontrados */}
        {term && totalCount > 0 && (
          <div className="mt-5 p-4 rounded-2xl bg-red-50/60 dark:bg-red-950/30 border border-red-100 dark:border-red-900/50 text-xs sm:text-sm text-gray-700 dark:text-zinc-200 leading-relaxed">
            <strong className="text-cut-red dark:text-red-400 font-semibold">Resumo da busca:</strong> Encontramos{' '}
            <strong>{totalCount}</strong> {totalCount === 1 ? 'registro' : 'registros'} no portal para{' '}
            <em>“{initialQuery}”</em>
            {results.materias.length > 0 && ` — incluindo ${results.materias.length} matéria(s)`}
            {results.opiniao.length > 0 && `, ${results.opiniao.length} artigo(s)`}
            {results.videos.length > 0 && `, ${results.videos.length} vídeo(s) curto(s)`}
            {results.estaduais.length > 0 && `, ${results.estaduais.length} estadual(is)`}
            {results.ramos.length > 0 && `, ${results.ramos.length} ramo(s)`}
            {results.indicadores.length > 0 && ` e ${results.indicadores.length} indicador(es) econômico(s)`}.
          </div>
        )}
      </div>

      {/* Filtros por tipo */}
      {term && totalCount > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
          {[
            { id: 'todos', label: `Todos (${totalCount})` },
            results.materias.length > 0 && { id: 'materias', label: `Notícias (${results.materias.length})` },
            results.opiniao.length > 0 && { id: 'opiniao', label: `Artigos (${results.opiniao.length})` },
            results.videos.length > 0 && { id: 'videos', label: `Vídeos (${results.videos.length})` },
            (results.estaduais.length > 0 || results.ramos.length > 0) && {
              id: 'rede',
              label: `Rede Federativa (${results.estaduais.length + results.ramos.length})`,
            },
            results.indicadores.length > 0 && { id: 'indicadores', label: `Indicadores (${results.indicadores.length})` },
          ]
            .filter(Boolean)
            .map((t) => (
              <button
                key={t.id}
                onClick={() => setFilter(t.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                  filter === t.id
                    ? 'bg-cut-red text-white shadow-sm'
                    : 'bg-white dark:bg-[#181A20] text-gray-600 dark:text-zinc-300 border border-gray-200 dark:border-zinc-700 hover:border-cut-red hover:text-cut-red dark:hover:text-red-400'
                }`}
              >
                {t.label}
              </button>
            ))}
        </div>
      )}

      {/* Sem resultados */}
      {term && totalCount === 0 && (
        <div className="bg-white dark:bg-[#181A20] rounded-3xl border border-gray-200 dark:border-zinc-800 p-10 text-center">
          <p className="text-sm font-medium text-gray-700 dark:text-zinc-200 mb-2">
            Nenhum resultado encontrado para “{initialQuery}”.
          </p>
          <p className="text-xs text-gray-500 dark:text-zinc-400">
            Tente outra palavra-chave ou clique em uma das sugestões acima.
          </p>
        </div>
      )}

      {/* Resultados agrupados */}
      <div className="space-y-8">
        {/* NOTÍCIAS (16:9 + título fora da foto) */}
        {(filter === 'todos' || filter === 'materias') && results.materias.length > 0 && (
          <section>
            <h2 className="font-display font-bold text-lg text-gray-900 dark:text-zinc-100 flex items-center gap-2 mb-4">
              <Newspaper size={18} className="text-cut-red" /> Notícias e Multimídia
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.materias.map((m) => (
                <article
                  key={m.slug}
                  onClick={() => onOpenArticle(m)}
                  className="group cursor-pointer bg-white dark:bg-[#181A20] rounded-2xl overflow-hidden border border-gray-200/80 dark:border-zinc-800 hover:border-cut-red/50 shadow-sm hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-zinc-900">
                    <div className="img-hover w-full h-full">
                      <img src={m.image} alt={m.title} className="w-full h-full object-cover" />
                    </div>
                    <span className="absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full bg-cut-red transition-all duration-500" />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cut-red dark:text-red-400 block mb-1">
                        {m.category}
                      </span>
                      <h3 className="font-display font-semibold text-base text-gray-900 dark:text-zinc-100 group-hover:text-cut-red dark:group-hover:text-red-400 transition-colors leading-snug">
                        {m.title}
                      </h3>
                    </div>
                    <div className="mt-3 pt-2 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between text-xs font-medium text-cut-red dark:text-red-400">
                      <span>Ler matéria</span>
                      <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ARTIGOS */}
        {(filter === 'todos' || filter === 'opiniao') && results.opiniao.length > 0 && (
          <section>
            <h2 className="font-display font-bold text-lg text-gray-900 dark:text-zinc-100 flex items-center gap-2 mb-4">
              <PenTool size={18} className="text-cut-red" /> Artigos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.opiniao.map((art) => (
                <article
                  key={art.id}
                  onClick={() => onOpenArticle(art)}
                  className="group cursor-pointer bg-white dark:bg-[#181A20] rounded-2xl border border-gray-200/80 dark:border-zinc-800 hover:border-cut-red/50 p-5 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="text-xs font-semibold text-cut-red dark:text-red-400 mb-1">
                    {art.author} • {art.authorRole}
                  </div>
                  <h3 className="font-serif font-semibold text-lg text-gray-900 dark:text-zinc-100 group-hover:text-cut-red dark:group-hover:text-red-400 transition-colors">
                    “{art.title}”
                  </h3>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* VÍDEOS CURTOS (Shorts 9:16) */}
        {(filter === 'todos' || filter === 'videos') && results.videos.length > 0 && (
          <section>
            <h2 className="font-display font-bold text-lg text-gray-900 dark:text-zinc-100 flex items-center gap-2 mb-4">
              <Film size={18} className="text-cut-red" /> Vídeos curtos
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {results.videos.map((v) => (
                <button
                  key={v.id}
                  onClick={() => onOpenVideo(v.idx)}
                  className="group relative aspect-[9/16] rounded-2xl overflow-hidden text-left shadow-md cursor-pointer"
                >
                  {v.video ? (
                    <video
                      src={v.video}
                      poster={v.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={v.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <img src={v.image} alt={v.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-11 h-11 rounded-full bg-cut-red text-white flex items-center justify-center shadow-lg">
                      <Play size={18} fill="#fff" className="ml-0.5" />
                    </span>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-3.5 text-white font-display font-semibold text-sm photo-text-shadow">
                    {v.title}
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* REDE FEDERATIVA (ESTADUAIS + RAMOS) */}
        {(filter === 'todos' || filter === 'rede') &&
          (results.estaduais.length > 0 || results.ramos.length > 0) && (
            <section>
              <h2 className="font-display font-bold text-lg text-gray-900 dark:text-zinc-100 flex items-center gap-2 mb-4">
                <MapPin size={18} className="text-cut-red" /> Estaduais e Ramos
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.estaduais.map((e) => (
                  <button
                    key={e.uf}
                    onClick={() => onSelectEstado(e.uf)}
                    className="bg-white dark:bg-[#181A20] rounded-2xl border border-gray-200 dark:border-zinc-800 hover:border-cut-red p-4 text-left shadow-sm hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="text-[10px] font-semibold uppercase text-cut-red dark:text-red-400 mb-1">
                      CUT Estadual • {e.regiao}
                    </div>
                    <div className="font-display font-bold text-base text-gray-900 dark:text-zinc-100">
                      CUT {e.nome} ({e.uf})
                    </div>
                    <div className="text-xs text-gray-500 dark:text-zinc-400 mt-1">
                      Presidente: {e.presidente} • {e.sindicatos} sindicatos
                    </div>
                  </button>
                ))}
                {results.ramos.map((r) => (
                  <button
                    key={r.sigla}
                    onClick={() => onSelectRamo(r.sigla)}
                    className="bg-white dark:bg-[#181A20] rounded-2xl border border-gray-200 dark:border-zinc-800 hover:border-cut-red p-4 text-left shadow-sm hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="text-[10px] font-semibold uppercase text-cut-red dark:text-red-400 mb-1 flex items-center gap-1">
                      <Layers size={11} /> Ramo de Atuação
                    </div>
                    <div className="font-display font-bold text-base text-gray-900 dark:text-zinc-100">
                      {r.sigla} • {r.setor}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-zinc-400 mt-1 line-clamp-1">{r.nome}</div>
                  </button>
                ))}
              </div>
            </section>
          )}

        {/* INDICADORES ECONÔMICOS */}
        {(filter === 'todos' || filter === 'indicadores') && results.indicadores.length > 0 && (
          <section>
            <h2 className="font-display font-bold text-lg text-gray-900 dark:text-zinc-100 flex items-center gap-2 mb-4">
              <TrendingUp size={18} className="text-cut-red" /> Indicadores Econômicos
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.indicadores.map((i) => (
                <div key={i.label} className="bg-white dark:bg-[#181A20] rounded-2xl border border-gray-200 dark:border-zinc-800 p-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-gray-800 dark:text-zinc-100">{i.label}</div>
                    <div className="text-xs text-gray-400 dark:text-zinc-500">{i.var}</div>
                  </div>
                  <div className="font-display font-bold text-xl text-cut-red dark:text-red-400">{i.valor}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
