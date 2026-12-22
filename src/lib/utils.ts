import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDateReadable(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function getWhatsAppInquiryUrl(message: string, phone = "919829000000"): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildInquiryHref(params: {
  type: "package" | "destination" | "car-rental" | "custom";
  item?: string;
  name?: string;
}): string {
  const sp = new URLSearchParams({ type: params.type });
  if (params.item) sp.set("item", params.item);
  if (params.name) sp.set("name", params.name);
  return `/inquiry?${sp.toString()}`;
}
