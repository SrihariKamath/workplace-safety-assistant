export type Severity = "Low" | "Medium" | "High" | "Critical";

export type Incident = {
  id: string;
  location: string;
  incident_type: string;
  severity: Severity;
  description: string;
  equipment_involved?: string;
  immediate_action: string;
  reported_by_role: string;
  status: string;
  reported_at: string;
};

export type IncidentCreate = Omit<Incident, "id" | "status" | "reported_at">;

export type DashboardMetrics = {
  total_incidents: number;
  open_incidents: number;
  high_severity_incidents: number;
  near_misses: number;
  incidents_by_type: { name: string; value: number }[];
  incidents_by_location: { name: string; value: number }[];
  monthly_trend: { month: string; incidents: number }[];
  severity_breakdown: { name: string; value: number }[];
};

export type SafetyDocument = {
  id: string;
  title: string;
  category: string;
  uploaded_date: string;
  status: string;
  summary: string;
};

export type Notification = {
  id: string;
  title: string;
  message: string;
  severity: Severity;
  created_at: string;
  read: boolean;
  related_incident_id?: string;
};

export type ChatResponse = {
  answer: string;
  sources: { title: string; category: string; excerpt: string }[];
  disclaimer: string;
};

const API_BASE =
  import.meta.env.VITE_API_BASE_URL ?? "";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const api = {
  metrics: () => request<DashboardMetrics>("/api/dashboard/metrics"),

  incidents: () => request<Incident[]>("/api/incidents"),

  createIncident: (payload: IncidentCreate) =>
    request<Incident>("/api/incidents", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  documents: () => request<SafetyDocument[]>("/api/documents"),

  chat: (question: string, role: string) =>
    request<ChatResponse>("/api/chat", {
      method: "POST",
      body: JSON.stringify({
        question,
        user_role: role,
      }),
    }),

  notifications: () => request<Notification[]>("/api/notifications"),

  markNotificationRead: (id: string) =>
    request<Notification>(`/api/notifications/${id}/read`, {
      method: "PATCH",
    }),
};
