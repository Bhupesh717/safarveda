export class ApiError extends Error {
  status: number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

interface RequestOptions extends RequestInit {
  timeoutMs?: number;
  revalidate?: number | false;
}

export async function apiFetch<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const { timeoutMs = 10000, revalidate, headers, ...rest } = options;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...rest,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...headers,
      },
      signal: controller.signal,
      ...(revalidate !== undefined ? { next: { revalidate } } : {}),
    });

    if (!response.ok) {
      let errorPayload: unknown;
      try {
        errorPayload = await response.json();
      } catch {
        errorPayload = await response.text();
      }
      throw new ApiError(
        `API request failed (${response.status}) for ${url}`,
        response.status,
        errorPayload
      );
    }

    return (await response.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}
