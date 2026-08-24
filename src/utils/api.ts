import type {
  AvatarData,
  CardData,
  CardFormData,
  UserData,
  UserInfoData,
} from '../types/types.ts';

class Api {
  private readonly _baseUrl: string;
  private readonly _headers: HeadersInit;

  constructor(baseUrl: string, token: string) {
    this._baseUrl = baseUrl;
    this._headers = {
      authorization: token,
      'Content-Type': 'application/json',
    };
  }

  private async _request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${this._baseUrl}${endpoint}`, {
      ...options,
      headers: {
        ...this._headers,
        ...(options.headers ?? {}),
      },
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  }

  public async getUserInfo(): Promise<UserData> {
    return this._request<UserData>('/users/me');
  }

  public async getInitialCards(): Promise<CardData[]> {
    return this._request<CardData[]>('/cards');
  }

  public async addLike(cardId: string): Promise<CardData> {
    return this._request<CardData>(`/cards/${cardId}/likes`, {
      method: 'PUT',
    });
  }

  public async removeLike(cardId: string): Promise<CardData> {
    return this._request<CardData>(`/cards/${cardId}/likes`, {
      method: 'DELETE',
    });
  }

  public async deleteCard(cardId: string): Promise<void> {
    await this._request<void>(`/cards/${cardId}`, {
      method: 'DELETE',
    });
  }

  public async updateUserInfo(data: UserInfoData): Promise<UserData> {
    return this._request<UserData>('/users/me', {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  public async updateAvatar(data: AvatarData): Promise<UserData> {
    return this._request<UserData>('/users/me/avatar', {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  public async addCard(data: CardFormData): Promise<CardData> {
    return this._request<CardData>('/cards', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
}

const api = new Api(
  'https://around-api.es.tripleten-services.com/v1',
  '0c97b280-d67a-4da9-9e86-675845ae2131'
);

export default api;
