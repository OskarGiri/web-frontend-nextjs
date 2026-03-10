/**
 * HTTP Client wrapper for making API calls
 */

interface HttpClientOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  body?: unknown;
}

interface HttpResponse<T> {
  data: T;
  status: number;
}

class HttpClient {
  private baseUrl: string;

  constructor(baseUrl: string = '') {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    path: string,
    options: HttpClientOptions = {}
  ): Promise<HttpResponse<T>> {
    const url = `${this.baseUrl}${path}`;
    const { method = 'GET', headers = {}, body } = options;

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    const data = await response.json();

    return {
      data,
      status: response.status,
    };
  }

  async get<T>(path: string): Promise<HttpResponse<T>> {
    return this.request<T>(path, { method: 'GET' });
  }

  async post<T>(path: string, body: unknown): Promise<HttpResponse<T>> {
    return this.request<T>(path, { method: 'POST', body });
  }

  async put<T>(path: string, body: unknown): Promise<HttpResponse<T>> {
    return this.request<T>(path, { method: 'PUT', body });
  }

  async delete<T>(path: string): Promise<HttpResponse<T>> {
    return this.request<T>(path, { method: 'DELETE' });
  }
}

export default HttpClient;

