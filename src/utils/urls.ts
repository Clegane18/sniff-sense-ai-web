import { apiBaseURL } from "../services/apiClient";

export function toAbsoluteUrl(path?: string | null): string | undefined {
  if (!path) return undefined;
  const trimmed = path.trim();
  // Already absolute (http/https), protocol-relative, data URI
  if (/^(?:[a-z]+:)?\/\//i.test(trimmed) || trimmed.startsWith("data:")) {
    return trimmed;
  }
  // Normalize backslashes and ensure leading slash for typical static mounts
  const normalized = trimmed.replace(/\\+/g, "/");
  const base = apiBaseURL.replace(/\/$/, "");
  const rel = normalized.startsWith("/") ? normalized : `/${normalized}`;
  return `${base}${rel}`;
}
