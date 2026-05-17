/**
 * A standard, type-safe HTTP client wrapper using native fetch.
 * Follows the design guidelines defined in the project architecture rules.
 */
export async function http<T>(
  input: RequestInfo,
  init?: RequestInit
): Promise<T> {
  const response = await fetch(input, init);

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
  }

  return await response.json() as T;
}
