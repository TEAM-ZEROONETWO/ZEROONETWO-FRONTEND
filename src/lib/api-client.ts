import { API_BASE_URL, IS_API_MOCKING_ENABLED } from "@/lib/env";

type QueryParams = Record<string, string | number | boolean | null | undefined>;

interface RequestOptions {
  params?: QueryParams;
  headers?: HeadersInit;
  signal?: AbortSignal;
}

export class ApiError extends Error {
  constructor(
    /** HTTP 상태 코드. 서버에 연결하지 못했으면 0이다. */
    readonly status: number,
    message: string,
    /** 서버가 보낸 오류 본문 */
    readonly body?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function buildUrl(path: string, params: QueryParams = {}) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== null && value !== undefined) search.set(key, String(value));
  }
  const query = search.toString();
  return `${API_BASE_URL}${path}${query ? `?${query}` : ""}`;
}

async function parseBody(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function getErrorMessage(body: unknown) {
  if (typeof body === "object" && body !== null && "message" in body) {
    if (typeof body.message === "string") return body.message;
  }
  return "요청을 처리하지 못했습니다.";
}

async function request<T>(
  method: string,
  path: string,
  { params, headers: customHeaders, signal }: RequestOptions = {},
  body?: unknown,
): Promise<T> {
  // 목 서버가 준비되기 전에 요청이 나가지 않게 기다린다.
  if (IS_API_MOCKING_ENABLED && typeof window !== "undefined") {
    const { startMocking } = await import("@/mocks/browser");
    await startMocking();
  }

  const headers = new Headers(customHeaders);
  headers.set("Accept", "application/json");

  // FormData의 Content-Type은 브라우저가 직접 정한다.
  const isFormData = body instanceof FormData;
  if (body !== undefined && !isFormData) headers.set("Content-Type", "application/json");

  let response: Response;
  try {
    response = await fetch(buildUrl(path, params), {
      method,
      headers,
      signal,
      body: isFormData || body === undefined ? body : JSON.stringify(body),
    });
  } catch (error) {
    // 요청 취소는 오류로 바꾸지 않고 그대로 넘긴다.
    if (signal?.aborted) throw error;
    throw new ApiError(0, "서버에 연결하지 못했습니다.");
  }

  const responseBody = await parseBody(response);
  if (!response.ok) {
    throw new ApiError(response.status, getErrorMessage(responseBody), responseBody);
  }
  return responseBody as T;
}

export const api = {
  get: <T>(path: string, options?: RequestOptions) => request<T>("GET", path, options),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("POST", path, options, body),
  put: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("PUT", path, options, body),
  patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("PATCH", path, options, body),
  delete: <T>(path: string, options?: RequestOptions) => request<T>("DELETE", path, options),
};
