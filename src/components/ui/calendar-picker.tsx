"use client";

import { format, isBefore, startOfDay } from "date-fns";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { DayPicker } from "react-day-picker";
import { cn } from "@/lib/utils";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

interface CalendarPickerProps {
  id?: string;
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  defaultMode?: "date" | "month";
  allowModeSwitch?: boolean;
  invalid?: boolean;
  className?: string;
  triggerClassName?: string;
  align?: "left" | "right";
}

function parseValueToDate(val?: string): Date | undefined {
  if (!val) return undefined;
  // Exact date YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(val)) {
    const [y, m, d] = val.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  // Month string YYYY-MM
  if (/^\d{4}-\d{2}$/.test(val)) {
    const [y, m] = val.split("-").map(Number);
    return new Date(y, m - 1, 1);
  }
  return undefined;
}

function formatDisplayLabel(val?: string): string | null {
  if (!val) return null;
  const parsed = parseValueToDate(val);
  if (!parsed) return val;
  if (/^\d{4}-\d{2}$/.test(val)) {
    return format(parsed, "MMMM yyyy");
  }
  return format(parsed, "dd MMM yyyy");
}

export function CalendarPicker({
  id,
  value,
  onChange,
  placeholder = "Choose travel date",
  defaultMode = "date",
  allowModeSwitch = true,
  invalid = false,
  className,
  triggerClassName,
  align = "left",
}: CalendarPickerProps) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"date" | "month">(defaultMode);
  const [year, setYear] = useState(() => {
    const parsed = parseValueToDate(value);
    return parsed ? parsed.getFullYear() : new Date().getFullYear();
  });
  const containerRef = useRef<HTMLDivElement>(null);

  const today = useMemo(() => startOfDay(new Date()), []);
  const selectedDate = useMemo(() => parseValueToDate(value), [value]);
  const displayLabel = useMemo(() => formatDisplayLabel(value), [value]);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handlePickDate = (date?: Date) => {
    if (!date) return;
    onChange(format(date, "yyyy-MM-dd"));
    setOpen(false);
  };

  const handlePickMonth = (monthIndex: number) => {
    const formatted = `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
    onChange(formatted);
    setOpen(false);
  };

  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <div
        className={cn(
          "w-full flex items-center justify-between gap-2 rounded-2xl border bg-ivory/60 px-4 py-3 text-sm transition-all duration-200",
          open
            ? "border-terracotta bg-white shadow-[0_0_0_3px_rgba(184,81,42,0.1)]"
            : invalid
            ? "border-red-400 bg-red-50/30 hover:border-red-500"
            : "border-line hover:border-sand-deep hover:bg-white",
          triggerClassName
        )}
      >
        <button
          id={id}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="flex-1 flex items-center gap-2.5 text-left min-w-0 cursor-pointer"
        >
          <CalendarIcon className="h-4 w-4 shrink-0 text-terracotta" />
          {displayLabel ? (
            <span className="truncate font-medium text-ink">{displayLabel}</span>
          ) : (
            <span className="truncate text-muted/80">{placeholder}</span>
          )}
        </button>

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear selected date"
            className="text-muted hover:text-ink transition-colors cursor-pointer shrink-0"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.985 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "absolute z-[95] mt-2 w-[312px] rounded-3xl border border-line bg-white p-4 shadow-[0_22px_55px_rgba(23,20,18,0.16)]",
              align === "right" ? "right-0" : "left-0"
            )}
          >
            {/* Mode Switcher */}
            {allowModeSwitch && (
              <div className="mb-3 grid grid-cols-2 gap-1 rounded-2xl bg-sand/75 p-1">
                <button
                  type="button"
                  onClick={() => setMode("date")}
                  className={cn(
                    "rounded-xl py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    mode === "date"
                      ? "bg-white text-ink shadow-sm"
                      : "text-muted hover:text-ink"
                  )}
                >
                  Exact Date
                </button>
                <button
                  type="button"
                  onClick={() => setMode("month")}
                  className={cn(
                    "rounded-xl py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    mode === "month"
                      ? "bg-white text-ink shadow-sm"
                      : "text-muted hover:text-ink"
                  )}
                >
                  Flexible Month
                </button>
              </div>
            )}

            {mode === "date" ? (
              <DayPicker
                mode="single"
                selected={selectedDate}
                onSelect={handlePickDate}
                defaultMonth={selectedDate ?? today}
                disabled={(date) => isBefore(date, today)}
                showOutsideDays
                classNames={{
                  root: "w-full font-sans",
                  months: "relative w-full",
                  month: "w-full space-y-2.5",
                  month_caption: "flex items-center justify-center h-9 px-8",
                  caption_label: "font-serif text-xl font-semibold text-ink",
                  nav: "flex items-center justify-between absolute top-0 left-0 right-0 h-9 pointer-events-none",
                  button_previous:
                    "pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-ivory text-ink hover:bg-sand transition-colors cursor-pointer",
                  button_next:
                    "pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-ivory text-ink hover:bg-sand transition-colors cursor-pointer",
                  month_grid: "w-full border-collapse",
                  weekdays: "grid grid-cols-7 mb-1",
                  weekday:
                    "text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-muted py-1",
                  week: "grid grid-cols-7",
                  day: "h-9 w-9 mx-auto p-0 flex items-center justify-center",
                  day_button:
                    "h-9 w-9 rounded-full text-xs font-medium text-ink transition-colors hover:bg-sand cursor-pointer flex items-center justify-center",
                  selected:
                    "[&>button]:bg-terracotta [&>button]:text-ivory [&>button]:hover:bg-terracotta-dark [&>button]:font-semibold",
                  today:
                    "[&>button]:border [&>button]:border-peacock [&>button]:text-peacock [&>button]:font-semibold",
                  outside: "[&>button]:text-muted/40",
                  disabled: "[&>button]:opacity-30 [&>button]:cursor-not-allowed [&>button]:hover:bg-transparent",
                }}
                components={{
                  Chevron: ({ orientation }) =>
                    orientation === "left" ? (
                      <ChevronLeft className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    ),
                }}
              />
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    disabled={year <= currentYear}
                    onClick={() => setYear((y) => Math.max(currentYear, y - 1))}
                    aria-label="Previous year"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-ivory text-ink hover:bg-sand disabled:opacity-35 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-serif text-xl font-semibold text-ink">{year}</span>
                  <button
                    type="button"
                    onClick={() => setYear((y) => y + 1)}
                    aria-label="Next year"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-ivory text-ink hover:bg-sand cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {MONTHS.map((label, idx) => {
                    const isPast = year === currentYear && idx < currentMonth;
                    const monthCode = `${year}-${String(idx + 1).padStart(2, "0")}`;
                    const isActive = value === monthCode;
                    return (
                      <button
                        key={label}
                        type="button"
                        disabled={isPast}
                        onClick={() => handlePickMonth(idx)}
                        className={cn(
                          "rounded-xl py-2.5 text-xs font-semibold transition-all cursor-pointer",
                          isActive
                            ? "bg-terracotta text-ivory shadow-sm"
                            : "bg-ivory text-ink hover:bg-sand border border-line/70",
                          isPast && "opacity-30 cursor-not-allowed hover:bg-ivory"
                        )}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-3 pt-2.5 border-t border-line/70 flex items-center justify-between text-[11px]">
              <button
                type="button"
                onClick={() => {
                  onChange(
                    mode === "month"
                      ? `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}`
                      : format(today, "yyyy-MM-dd")
                  );
                  setOpen(false);
                }}
                className="font-semibold text-peacock hover:underline cursor-pointer"
              >
                {mode === "month" ? "This Month" : "Today"}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="font-medium text-muted hover:text-ink cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
