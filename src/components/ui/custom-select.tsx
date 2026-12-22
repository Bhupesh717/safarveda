"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Loader2, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  prefix?: string;
}

interface CustomSelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  leadingIcon?: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  invalid?: boolean;
  emptyMessage?: string;
  className?: string;
  triggerClassName?: string;
  menuClassName?: string;
  compact?: boolean;
  ariaLabel?: string;
}

export function CustomSelect({
  id,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  searchable = false,
  searchPlaceholder = "Search...",
  leadingIcon,
  disabled = false,
  loading = false,
  invalid = false,
  emptyMessage = "No matching options",
  className,
  triggerClassName,
  menuClassName,
  compact = false,
  ariaLabel,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selected = useMemo(
    () => options.find((opt) => opt.value === value),
    [options, value]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!searchable || !q) return options.slice(0, 120);
    return options
      .filter(
        (opt) =>
          opt.label.toLowerCase().includes(q) ||
          opt.description?.toLowerCase().includes(q)
      )
      .slice(0, 120);
  }, [options, query, searchable]);

  useEffect(() => {
    if (!open) return;
    const onOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (open && searchable) {
      const idTimer = setTimeout(() => searchInputRef.current?.focus(), 40);
      return () => clearTimeout(idTimer);
    }
  }, [open, searchable]);

  const handleSelect = (optValue: string) => {
    onChange(optValue);
    setOpen(false);
    setQuery("");
  };

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        className={cn(
          "group w-full flex items-center justify-between gap-2.5 rounded-2xl border bg-ivory/60 text-left transition-all duration-200 cursor-pointer",
          compact ? "px-3.5 py-2.5 text-xs" : "px-4 py-3 text-sm",
          open
            ? "border-terracotta bg-white shadow-[0_0_0_3px_rgba(184,81,42,0.1)]"
            : invalid
            ? "border-red-400 bg-red-50/30 hover:border-red-500"
            : "border-line hover:border-sand-deep hover:bg-white",
          disabled && "opacity-55 cursor-not-allowed bg-sand/50 hover:bg-sand/50 hover:border-line",
          triggerClassName
        )}
      >
        <span className="flex items-center gap-2 min-w-0 flex-1">
          {leadingIcon && (
            <span className="shrink-0 text-terracotta/85">{leadingIcon}</span>
          )}
          {selected ? (
            <span className="flex items-center gap-2 min-w-0">
              {selected.prefix && (
                <span className="shrink-0 text-base leading-none">{selected.prefix}</span>
              )}
              <span className="truncate font-medium text-ink">{selected.label}</span>
            </span>
          ) : (
            <span className="truncate text-muted/80">{placeholder}</span>
          )}
        </span>

        <span className="shrink-0 flex items-center gap-1 text-muted">
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin text-terracotta" />
          ) : (
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform duration-250",
                open && "rotate-180 text-terracotta"
              )}
            />
          )}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.985 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "absolute left-0 right-0 z-[90] mt-2 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_20px_50px_rgba(23,20,18,0.14)] min-w-[220px]",
              menuClassName
            )}
          >
            {searchable && (
              <div className="p-2.5 border-b border-line/70 bg-ivory/60">
                <div className="relative flex items-center">
                  <Search className="h-3.5 w-3.5 text-muted absolute left-3 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={searchPlaceholder}
                    className="w-full rounded-xl border border-line bg-white pl-8 pr-7 py-2 text-xs text-ink placeholder:text-muted/75 focus:border-terracotta focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2.5 text-muted hover:text-ink cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}

            <ul
              role="listbox"
              className="max-h-64 overflow-y-auto p-1.5 space-y-0.5"
            >
              {loading ? (
                <li className="flex items-center justify-center gap-2 py-6 text-xs text-muted">
                  <Loader2 className="h-4 w-4 animate-spin text-terracotta" />
                  Loading options...
                </li>
              ) : filtered.length === 0 ? (
                <li className="py-6 px-3 text-center text-xs text-muted">
                  {emptyMessage}
                </li>
              ) : (
                filtered.map((opt) => {
                  const isActive = opt.value === value;
                  return (
                    <li key={opt.value} role="option" aria-selected={isActive}>
                      <button
                        type="button"
                        onClick={() => handleSelect(opt.value)}
                        className={cn(
                          "w-full flex items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer",
                          isActive
                            ? "bg-terracotta/10 text-terracotta-dark"
                            : "text-ink-soft hover:bg-sand/80 hover:text-ink"
                        )}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          {opt.prefix && (
                            <span className="shrink-0 text-base leading-none">
                              {opt.prefix}
                            </span>
                          )}
                          <span className="min-w-0">
                            <span className="block text-sm font-medium truncate">
                              {opt.label}
                            </span>
                            {opt.description && (
                              <span className="block text-[11px] text-muted truncate">
                                {opt.description}
                              </span>
                            )}
                          </span>
                        </span>
                        {isActive && (
                          <Check className="h-4 w-4 shrink-0 text-terracotta" />
                        )}
                      </button>
                    </li>
                  );
                })
              )}
              {searchable && options.length > 120 && !query.trim() && (
                <li className="px-3 py-2 text-center text-[11px] text-muted border-t border-line/60 mt-1">
                  Type to search all {options.length} options
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
