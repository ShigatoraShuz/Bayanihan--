export const STORAGE_KEYS = {
  requests: "bayanihan.requests.v1",
  commitments: "bayanihan.commitments.v1",
  notifications: "bayanihan.notifications.v1",
  profile: "bayanihan.profile.v1",
  saved: "bayanihan.saved.v1",
  draft: "bayanihan.draft.v1",
  theme: "bayanihan.theme.v1",
  language: "bayanihan.language.v1",
  user: "bayanihan.user.v1",
  reports: "bayanihan.reports.v1",
} as const

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key)
    return value ? (JSON.parse(value) as T) : fallback
  } catch {
    return fallback
  }
}

export function writeStorage<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}
