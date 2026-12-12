/** Helper fetch dengan default options & error handling */
export async function apiFetch<T = unknown>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
    ...options,
  })

  let data: unknown = null
  try {
    data = await res.json()
  } catch {
    /* ignore */
  }

  if (!res.ok) {
    const message =
      (data && typeof data === 'object' && 'error' in data && String((data as Record<string, unknown>).error)) ||
      `Request gagal (${res.status})`
    throw new Error(message)
  }

  return data as T
}
