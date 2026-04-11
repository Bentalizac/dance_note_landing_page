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

export interface RegisterRequest {
  email: string
  username: string
  password: string
}

export interface InviteLookupResponse {
  group_id: string
  group_name: string
  role: string | null
  expires_at: string
}

export interface RegisterWithInviteRequest {
  token: string
  username: string
  password: string
}

// --- API calls ---

export const authRegister = (data: RegisterRequest) =>
  apiFetch<void>('/api/v1/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  })

export const inviteLookup = (token: string) =>
  apiFetch<InviteLookupResponse>(`/api/v1/group-invites/lookup?token=${encodeURIComponent(token)}`)

export const registerWithInvite = (data: RegisterWithInviteRequest) =>
  apiFetch<void>('/api/v1/auth/register-with-invite', {
    method: 'POST',
    body: JSON.stringify(data),
  })
