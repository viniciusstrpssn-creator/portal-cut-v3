import { useState, useMemo, useEffect, useRef } from 'react';
import {
  ArrowLeft, ArrowRight, ChevronRight, ChevronLeft, Search, Newspaper,
  LayoutGrid, List, Tag as TagIcon, X, SlidersHorizontal, Clock
} from 'lucide-react';
import {
  destaquesSlider,
  secundarias,
  relacionadas,
  maisLidas,
  ultimasNoticias,
  gradeMateriasPool,
} from '../data/portalData';

const normalize = (s = '') =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

/* Gera números de página com reticências inteligentes para escalar para muitas páginas */
const buildPageNumbers = (current, total) => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = [1];
  if (current > 3) pages.push('...');
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i += 1) pages.push(i);
  if (current < total - 2) pages.push('...');
  pages.push(total);
  return pages;
};

export default function NoticiasPage({ onBack, onOpenArticle }) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [selectedCat, setSelectedCat] = useState('Todas');
  const [selectedTags, setSelectedTags] = useState([]);
  const [tagsDrawerOpen, setTagsDrawerOpen] = useState(false);
  const [tagSearch, setTagSearch] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(8);

  const listTopRef = useRef(null);

  // Consolida todas as notícias reais já existentes no portal sem duplicatas de título
  const allNews = useMemo(() => {
    const raw = [
      ...destaquesSlider,
      ...secundarias,
      ...relacionadas,
      ...ultimasNoticias,
      ...gradeMateriasPool,
      ...maisLidas,
    ];
    const seen = new Set();
    return raw.filter((item) => {
      const key = item.title.trim().toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, []);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(allNews.map((n) => n.category)));
    return ['Todas', ...cats];
  }, [allNews]);

  // Inventário completo de tags com contagem, ordenado por frequência (escala para muitas tags)
  const allTagsWithCount = useMemo(() => {
    const map = new Map();
    allNews.forEach((item) => {
      (item.tags || []).forEach((t) => {
        const clean = t.trim();
        if (!clean) return;
        map.set(clean, (map.get(clean) || 0) + 1);
      });
    });
    return Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [allNews]);

  // Top 6 tags mais relevantes na linha rápida (evita poluição quando houver dezenas/centenas)
  const topTags = useMemo(() => allTagsWithCount.slice(0, 6), [allTagsWithCount]);

  // Tags filtradas dentro da gaveta expansível
  const drawerTags = useMemo(() => {
    const q = normalize(tagSearch.trim());
    if (!q) return allTagsWithCount;
    return allTagsWithCount.filter((t) => normalize(t.name).includes(q));
  }, [allTagsWithCount, tagSearch]);

  const toggleTag = (tagName) => {
    setSelectedTags((prev) =>
      prev.includes(tagName) ? prev.filter((t) => t !== tagName) : [...prev, tagName]
    );
  };

  // Filtragem combinada (Categoria + Tags + Busca)
  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return allNews.filter((item) => {
      const matchCat = selectedCat === 'Todas' || item.category === selectedCat;
      const itemTags = item.tags || [];
      const matchTags =
        selectedTags.length === 0 ||
        selectedTags.every((t) => itemTags.includes(t));
      const matchQuery =
        !q ||
        normalize(item.title).includes(q) ||
        normalize(item.category).includes(q) ||
        normalize(item.text || '').includes(q) ||
        itemTags.some((t) => normalize(t).includes(q));
      return matchCat && matchTags && matchQuery;
    });
  }, [allNews, selectedCat, selectedTags, query]);

  // Resetar para página 1 sempre que mudar filtros ou quantidade por página
  useEffect(() => {
    setPage(1);
  }, [selectedCat, selectedTags, query, perPage]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * perPage;
  const paginatedItems = filtered.slice(startIdx, startIdx + perPage);
  const pageNumbers = buildPageNumbers(safePage, totalPages);

  const goToPage = (nextPage) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setPage(clamped);
    if (listTopRef.current) {
      listTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const hasActiveFilters = selectedCat !== 'Todas' || selectedTags.length > 0 || query.trim() !== '';

  const clearAllFilters = () => {
    setSelectedCat('Todas');
    setSelectedTags([]);
    setQuery('');
    setTagSearch('');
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
          <span className="uppercase tracking-wider font-semibold text-gray-700 dark:text-zinc-300">Notícias</span>
        </nav>
        <span className="text-xs text-gray-500 dark:text-zinc-400 font-medium">
          {filtered.length} {filtered.length === 1 ? 'matéria encontrada' : 'matérias encontradas'}
        </span>
      </div>

      {/* Cabeçalho + Busca + Alternador Grade/Lista */}
      <div
        ref={listTopRef}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5 scroll-mt-24"
      >
        <div>
          <div className="flex items-center gap-2 text-cut-red text-xs font-semibold uppercase tracking-wider mb-1">
            <Newspaper size={15} /> Cobertura Nacional
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 dark:text-white">
            Todas as Notícias
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Busca interna */}
          <div className="relative flex-1 sm:flex-none sm:w-64">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filtrar matérias..."
              aria-label="Filtrar matérias"
              className="w-full bg-white dark:bg-[#181A20] border border-gray-200 dark:border-zinc-700 rounded-full pl-9 pr-4 py-2 text-xs font-medium text-gray-800 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-cut-red/30 focus:border-cut-red"
            />
          </div>

          {/* Toggle de visualização: Grade ↔ Lista */}
          <div
            role="group"
            aria-label="Modo de visualização"
            className="inline-flex items-center bg-white dark:bg-[#181A20] border border-gray-200 dark:border-zinc-700 rounded-full p-1 shadow-sm"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-cut-red text-white shadow-sm'
                  : 'text-gray-600 dark:text-zinc-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <LayoutGrid size={14} />
              <span>Grade</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-cut-red text-white shadow-sm'
                  : 'text-gray-600 dark:text-zinc-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <List size={14} />
              <span>Lista</span>
            </button>
          </div>
        </div>
      </div>

      {/* Painel de Filtros: Categorias + Barra Inteligente de Tags */}
      <div className="bg-white dark:bg-[#181A20] rounded-2xl border border-gray-200/80 dark:border-zinc-800 shadow-sm p-4 mb-6 space-y-3.5 transition-colors">
        {/* Linha 1: Editorias / Categorias */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 shrink-0 mr-1">
            Editorias:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                selectedCat === cat
                  ? 'bg-cut-red text-white shadow-sm'
                  : 'bg-gray-100 dark:bg-[#20232B] text-gray-600 dark:text-zinc-300 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-cut-red dark:hover:text-red-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Linha 2: Tags em Destaque (Top 6) + Botão para Gaveta Escalável de Todas as Tags */}
        <div className="pt-3 border-t border-gray-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-gray-400 mr-1">
              <TagIcon size={12} className="text-cut-red" /> Tags populares:
            </span>
            {topTags.map((t) => {
              const active = selectedTags.includes(t.name);
              return (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => toggleTag(t.name)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-all cursor-pointer ${
                    active
                      ? 'bg-cut-red text-white border-cut-red shadow-sm'
                      : 'bg-[#FAFAFC] dark:bg-[#20232B] text-gray-700 dark:text-zinc-300 border-gray-200 dark:border-zinc-700 hover:border-cut-red/60 hover:text-cut-red dark:hover:text-red-400'
                  }`}
                >
                  <span>#{t.name}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      active ? 'bg-white/20 text-white' : 'bg-gray-200/70 dark:bg-zinc-700 text-gray-500 dark:text-zinc-300'
                    }`}
                  >
                    {t.count}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setTagsDrawerOpen((o) => !o)}
            aria-expanded={tagsDrawerOpen}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all shrink-0 cursor-pointer ${
              tagsDrawerOpen
                ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white'
                : 'bg-white dark:bg-[#20232B] text-gray-700 dark:text-zinc-200 border-gray-200 dark:border-zinc-700 hover:border-cut-red hover:text-cut-red dark:hover:text-red-400'
            }`}
          >
            <SlidersHorizontal size={13} />
            <span>Todas as tags ({allTagsWithCount.length})</span>
          </button>
        </div>

        {/* Gaveta Expansível de Tags com Busca Interna */}
        {tagsDrawerOpen && (
          <div className="pt-3.5 border-t border-gray-100 dark:border-zinc-800 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3">
              <div className="relative w-full sm:w-72">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={tagSearch}
                  onChange={(e) => setTagSearch(e.target.value)}
                  placeholder={`Buscar entre ${allTagsWithCount.length} tags...`}
                  className="w-full bg-gray-50 dark:bg-[#20232B] border border-gray-200 dark:border-zinc-700 rounded-full pl-8 pr-3 py-1.5 text-xs text-gray-800 dark:text-zinc-100 focus:outline-none focus:border-cut-red"
                />
              </div>
              <div className="flex items-center gap-3 text-[11px] text-gray-500 dark:text-zinc-400">
                <span>Ordenadas por número de matérias</span>
                {selectedTags.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedTags([])}
                    className="text-cut-red dark:text-red-400 font-semibold hover:underline cursor-pointer"
                  >
                    Limpar tags ({selectedTags.length})
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 max-h-44 overflow-y-auto pr-1">
              {drawerTags.length > 0 ? (
                drawerTags.map((t) => {
                  const active = selectedTags.includes(t.name);
                  return (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => toggleTag(t.name)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all cursor-pointer ${
                        active
                          ? 'bg-cut-red text-white border-cut-red shadow-sm'
                          : 'bg-gray-50 dark:bg-[#20232B] text-gray-700 dark:text-zinc-300 border-gray-200 dark:border-zinc-700 hover:border-cut-red hover:text-cut-red dark:hover:text-red-400'
                      }`}
                    >
                      <span>#{t.name}</span>
                      <span
                        className={`text-[10px] font-mono ${
                          active ? 'text-white/85' : 'text-gray-400'
                        }`}
                      >
                        ({t.count})
                      </span>
                    </button>
                  );
                })
              ) : (
                <span className="text-xs text-gray-400 py-2">
                  Nenhuma tag encontrada para “{tagSearch}”.
                </span>
              )}
            </div>
          </div>
        )}

        {/* Chips de Filtros Ativos */}
        {hasActiveFilters && (
          <div className="pt-3 border-t border-gray-100 dark:border-zinc-800 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[11px] text-gray-400 font-medium">Filtros ativos:</span>
            {selectedCat !== 'Todas' && (
              <button
                onClick={() => setSelectedCat('Todas')}
                className="inline-flex items-center gap-1 bg-red-50 dark:bg-red-950/50 text-cut-red dark:text-red-400 border border-red-200 dark:border-red-900/60 px-2.5 py-0.5 rounded-full text-[11px] font-semibold cursor-pointer"
              >
                Editoria: {selectedCat} <X size={11} />
              </button>
            )}
            {selectedTags.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className="inline-flex items-center gap-1 bg-red-50 dark:bg-red-950/50 text-cut-red dark:text-red-400 border border-red-200 dark:border-red-900/60 px-2.5 py-0.5 rounded-full text-[11px] font-semibold cursor-pointer"
              >
                #{tag} <X size={11} />
              </button>
            ))}
            {query.trim() && (
              <button
                onClick={() => setQuery('')}
                className="inline-flex items-center gap-1 bg-gray-100 dark:bg-[#20232B] text-gray-700 dark:text-zinc-200 px-2.5 py-0.5 rounded-full text-[11px] font-semibold cursor-pointer"
              >
                Busca: “{query}” <X size={11} />
              </button>
            )}
            <button
              onClick={clearAllFilters}
              className="ml-auto text-[11px] font-semibold text-gray-500 dark:text-zinc-400 hover:text-cut-red underline cursor-pointer"
            >
              Limpar tudo
            </button>
          </div>
        )}
      </div>

      {/* LISTAGEM: MODO GRADE OU MODO LISTA — TODAS IMAGENS 16:9 E TÍTULOS FORA DA FOTO */}
      {paginatedItems.length > 0 ? (
        viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {paginatedItems.map((item) => {
              const itemTags = item.tags || [];
              const visibleTags = itemTags.slice(0, 2);
              const extraTagsCount = Math.max(0, itemTags.length - 2);

              return (
                <article
                  key={item.slug}
                  onClick={() => onOpenArticle(item)}
                  className="group cursor-pointer bg-white dark:bg-[#181A20] rounded-2xl overflow-hidden border border-gray-200/80 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:border-cut-red/50 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-gray-100 dark:bg-zinc-900">
                    <div className="img-hover w-full h-full">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <span className="absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full bg-cut-red transition-all duration-500 z-10" />
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-cut-red dark:text-red-400">
                          {item.category}
                        </span>
                        <span className="text-[10px] text-gray-400 dark:text-zinc-500 inline-flex items-center gap-1 shrink-0">
                          <Clock size={10} /> {item.readTime}
                        </span>
                      </div>
                      <h2 className="font-display font-semibold text-[15px] md:text-[16px] text-gray-900 dark:text-zinc-100 leading-snug group-hover:text-cut-red dark:group-hover:text-red-400 transition-colors">
                        {item.title}
                      </h2>

                      {/* Tags compactas no card (máx. 2 + "+N") */}
                      {visibleTags.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-1">
                          {visibleTags.map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleTag(t);
                              }}
                              className={`text-[10px] font-medium px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                                selectedTags.includes(t)
                                  ? 'bg-cut-red text-white'
                                  : 'bg-gray-100 dark:bg-[#20232B] text-gray-600 dark:text-zinc-300 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-cut-red dark:hover:text-red-400'
                              }`}
                            >
                              #{t}
                            </button>
                          ))}
                          {extraTagsCount > 0 && (
                            <span
                              title={itemTags.slice(2).map((t) => `#${t}`).join(', ')}
                              className="text-[10px] font-mono text-gray-400 bg-gray-50 dark:bg-[#20232B] border border-gray-200/70 dark:border-zinc-700 px-1.5 py-0.5 rounded-full"
                            >
                              +{extraTagsCount}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-2.5 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between text-[11px] font-medium text-cut-red dark:text-red-400">
                      <span>Ler matéria</span>
                      <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* MODO LISTA EDITORIAL (IMAGENS 16:9) */
          <div className="space-y-3.5">
            {paginatedItems.map((item) => {
              const itemTags = item.tags || [];
              const visibleTags = itemTags.slice(0, 3);
              const extraTagsCount = Math.max(0, itemTags.length - 3);

              return (
                <article
                  key={item.slug}
                  onClick={() => onOpenArticle(item)}
                  className="group cursor-pointer bg-white dark:bg-[#181A20] rounded-2xl overflow-hidden border border-gray-200/80 dark:border-zinc-800 shadow-sm hover:shadow-lg hover:border-cut-red/50 transition-all duration-300 flex flex-col sm:flex-row items-center sm:items-stretch"
                >
                  <div className="relative w-full sm:w-64 md:w-72 shrink-0 aspect-video overflow-hidden bg-gray-100 dark:bg-zinc-900">
                    <div className="img-hover w-full h-full">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <span className="absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full bg-cut-red transition-all duration-500 z-10" />
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3 w-full">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] mb-1.5">
                        <span className="bg-red-50 dark:bg-red-950/50 text-cut-red dark:text-red-400 border border-red-100 dark:border-red-900/50 font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-[10px]">
                          {item.category}
                        </span>
                        <span className="text-gray-400 dark:text-zinc-500 inline-flex items-center gap-1">
                          <Clock size={11} />
                          {item.readTime}
                        </span>
                      </div>

                      <h2 className="font-display font-bold text-base sm:text-lg text-gray-900 dark:text-zinc-100 leading-snug group-hover:text-cut-red dark:group-hover:text-red-400 transition-colors">
                        {item.title}
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-gray-100 dark:border-zinc-800">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {visibleTags.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleTag(t);
                            }}
                            className={`text-[10px] font-medium px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                              selectedTags.includes(t)
                                ? 'bg-cut-red text-white'
                                : 'bg-gray-100 dark:bg-[#20232B] text-gray-600 dark:text-zinc-300 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-cut-red dark:hover:text-red-400'
                            }`}
                          >
                            #{t}
                          </button>
                        ))}
                        {extraTagsCount > 0 && (
                          <span
                            title={itemTags.slice(3).map((t) => `#${t}`).join(', ')}
                            className="text-[10px] font-mono text-gray-400 bg-gray-50 dark:bg-[#20232B] border border-gray-200/70 dark:border-zinc-700 px-1.5 py-0.5 rounded-full"
                          >
                            +{extraTagsCount}
                          </span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-cut-red dark:text-red-400 shrink-0">
                        Ler matéria <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : (
        <div className="bg-white dark:bg-[#181A20] rounded-3xl border border-gray-200 dark:border-zinc-800 p-10 text-center">
          <p className="text-sm text-gray-600 dark:text-zinc-300 mb-3">
            Nenhuma matéria encontrada para os filtros selecionados.
          </p>
          <button
            onClick={clearAllFilters}
            className="bg-cut-red text-white px-5 py-2 rounded-full text-xs font-semibold cursor-pointer"
          >
            Limpar filtros
          </button>
        </div>
      )}

      {/* BARRA DE PAGINAÇÃO */}
      {filtered.length > 0 && (
        <div className="mt-8 pt-6 border-t border-gray-200/90 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Resumo + Seletor de itens por página */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 dark:text-zinc-400">
            <span>
              Exibindo{' '}
              <strong className="text-gray-800 dark:text-zinc-100">
                {startIdx + 1}–{Math.min(startIdx + perPage, filtered.length)}
              </strong>{' '}
              de <strong className="text-gray-800 dark:text-zinc-100">{filtered.length}</strong> matérias
            </span>
            <span className="text-gray-300 dark:text-zinc-700">|</span>
            <label className="inline-flex items-center gap-1.5">
              <span>Por página:</span>
              <select
                value={perPage}
                onChange={(e) => setPerPage(Number(e.target.value))}
                className="bg-white dark:bg-[#181A20] border border-gray-200 dark:border-zinc-700 rounded-lg px-2 py-1 text-xs font-semibold text-gray-800 dark:text-zinc-100 focus:outline-none focus:border-cut-red cursor-pointer"
              >
                {[8, 12, 16].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Controles de Página */}
          <nav aria-label="Paginação de notícias" className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => goToPage(safePage - 1)}
              disabled={safePage === 1}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-[#181A20] border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-200 hover:border-cut-red hover:text-cut-red disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <ChevronLeft size={14} /> Anterior
            </button>

            {pageNumbers.map((p, idx) =>
              p === '...' ? (
                <span key={`dots-${idx}`} className="px-2 text-xs text-gray-400 select-none">
                  …
                </span>
              ) : (
                <button
                  key={p}
                  type="button"
                  onClick={() => goToPage(p)}
                  aria-current={p === safePage ? 'page' : undefined}
                  className={`w-8 h-8 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    p === safePage
                      ? 'bg-cut-red text-white shadow-sm'
                      : 'bg-white dark:bg-[#181A20] border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-200 hover:border-cut-red hover:text-cut-red'
                  }`}
                >
                  {p}
                </button>
              )
            )}

            <button
              type="button"
              onClick={() => goToPage(safePage + 1)}
              disabled={safePage === totalPages}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-[#181A20] border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-200 hover:border-cut-red hover:text-cut-red disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              Próxima <ChevronRight size={14} />
            </button>
          </nav>
        </div>
      )}
    </main>
  );
}
