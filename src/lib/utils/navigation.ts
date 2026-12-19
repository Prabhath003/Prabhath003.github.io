import { NAV_ITEMS } from "@/lib/constants/navigation";

/**
 * Normalize a pathname so "/projects/" (trailingSlash export) matches "/projects".
 */
export function normalizePath(pathname: string | null): string {
  if (!pathname) return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

/**
 * Get the question associated with a page route
 * Used to display the appropriate question on portfolio pages
 */
export function getPageQuestion(pathname: string | null): string {
  const path = normalizePath(pathname);
  const navItem = NAV_ITEMS.find((item) => item.href === path);
  return navItem?.question || "What can I help you with?";
}
