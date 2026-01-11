type NextFetchOptions = {
  revalidate?: number | false;
  tags?: string[];
};

type FetchOptions = RequestInit & {
  next?: NextFetchOptions;
};

export async function fetchJson<T>(url: string, options?: FetchOptions): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      Accept: 'application/json',
      ...(options?.headers ?? {}),
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status} ${response.statusText}`);
  }

  return (await response.json()) as T;
}
