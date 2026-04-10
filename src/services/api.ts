import { API_BASE_URL } from '../config'

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw { status: res.status, message: body.detail ?? 'Request failed' }
  }
  return res.json() as Promise<T>
}

// --- Types ---

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  access_token: string
  token_type: string
}

export interface RegisterRequest {
  email: string
  username: string
  password: string
}

export interface RegisterResponse {
  id: string
  email: string
  username: string
}

export interface UpdateUserInfoRequest {
  first_name?: string
  last_name?: string
}

export interface InviteLookupResponse {
  email: string
  valid: boolean
}

export interface RegisterWithInviteRequest {
  token: string
  username: string
  password: string
  first_name?: string
  last_name?: string
}

export interface RegisterWithInviteResponse {
  access_token: string
  token_type: string
}

// --- API calls ---

export const authLogin = (data: LoginRequest) =>
  apiFetch<LoginResponse>('/api/v1/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  })

export const authRegister = (data: RegisterRequest) =>
  apiFetch<RegisterResponse>('/api/v1/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  })

export const updateUserInfo = (data: UpdateUserInfoRequest, accessToken: string) =>
  apiFetch<void>('/api/v1/users/me/info', {
    method: 'PATCH',
    body: JSON.stringify(data),
    headers: { Authorization: `Bearer ${accessToken}` },
  })

export const inviteLookup = (token: string) =>
  apiFetch<InviteLookupResponse>(`/api/v1/invites/lookup?token=${encodeURIComponent(token)}`)

export const registerWithInvite = (data: RegisterWithInviteRequest) =>
  apiFetch<RegisterWithInviteResponse>('/api/v1/auth/register-with-invite', {
    method: 'POST',
    body: JSON.stringify(data),
  })
