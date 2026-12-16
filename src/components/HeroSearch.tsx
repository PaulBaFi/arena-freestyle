import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import Fuse from "fuse.js";
import {
  ArrowUpRight,
  Calendar,
  FolderOpen,
  MapPin,
  Search,
  X,
} from "lucide-react";
import {
  SEARCH_INDEX,
  type SearchItem,
  type SearchItemType,
} from "@/lib/search";

const TYPE_ICON: Record<SearchItemType, typeof Calendar> = {
  Evento: Calendar,
  Lugar: MapPin,
  Categoría: FolderOpen,
};

export default function HeroSearch() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const fuse = useMemo(
    () =>
      new Fuse(SEARCH_INDEX, {
        keys: [
          { name: "titulo", weight: 0.55 },
          { name: "subtitulo", weight: 0.25 },
          { name: "tipo", weight: 0.1 },
          { name: "keywords", weight: 0.1 },
        ],
        threshold: 0.35,
        ignoreLocation: true,
        minMatchCharLength: 2,
      }),
    [],
  );

  const results = useMemo<SearchItem[]>(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];
    return fuse.search(trimmed, { limit: 6 }).map((res) => res.item);
  }, [query, fuse]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (results.length > 0) {
      const target = activeIndex >= 0 ? results[activeIndex] : results[0];
      window.location.hash = target.href;
      setIsOpen(false);
    } else if (query.trim()) {
      setIsOpen(true);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || results.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? results.length - 1 : prev - 1));
    } else if (e.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  };

  const clearSearch = () => {
    setQuery("");
    setActiveIndex(-1);
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const showDropdown = isOpen && query.trim().length > 0;

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-2xl px-2">
      <form onSubmit={handleSubmit} className="search-bar" role="search">
        <Search
          className="search-bar__leading-icon w-5 h-5"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          name="q"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => {
            if (query.trim()) setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          aria-expanded={showDropdown}
          aria-controls="hero-search-results"
          aria-activedescendant={
            activeIndex >= 0
              ? `search-result-${results[activeIndex]?.id}`
              : undefined
          }
          className="search-bar__input"
          placeholder="Buscar eventos, artistas o lugares..."
        />

        {query && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Limpiar búsqueda"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted-ink hover:bg-white/10 hover:text-base-ink transition-colors cursor-pointer"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}

        <button type="submit" className="search-bar__submit">
          Buscar
        </button>
      </form>

      {showDropdown && (
        <div
          id="hero-search-results"
          role="listbox"
          className="absolute left-2 right-2 top-full z-40 mt-2.5 overflow-hidden rounded-2xl border border-white/10 bg-surface-accent/95 backdrop-blur-xl shadow-2xl shadow-black/60"
        >
          {results.length > 0 ? (
            <ul className="divide-y divide-white/5 max-h-80 overflow-y-auto">
              {results.map((item, idx) => {
                const Icon = TYPE_ICON[item.tipo];
                const isSelected = idx === activeIndex;

                return (
                  <li
                    key={item.id}
                    id={`search-result-${item.id}`}
                    role="option"
                    aria-selected={isSelected}
                  >
                    <a
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex items-center gap-3.5 px-4 py-3 transition-colors ${
                        isSelected ? "bg-white/10" : "hover:bg-white/5"
                      }`}
                    >
                      <img
                        src={item.imagen}
                        alt={item.titulo}
                        className="size-12 shrink-0 rounded-lg object-cover bg-surface-base"
                        loading="lazy"
                      />

                      <div className="min-w-0 flex-1 text-left">
                        <div className="flex items-center gap-2">
                          <p className="truncate font-display text-sm sm:text-base font-semibold text-base-ink">
                            {item.titulo}
                          </p>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-muted-ink">
                          {item.subtitulo}
                        </p>
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-medium text-muted-ink">
                        <Icon
                          className="size-3 text-primary"
                          aria-hidden="true"
                        />
                        {item.tipo}
                      </span>

                      <ArrowUpRight
                        className="size-4 shrink-0 text-muted-ink"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-4 py-6 text-center text-sm text-muted-ink">
              No se encontraron resultados para{" "}
              <span className="font-semibold text-base-ink">"{query}"</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
