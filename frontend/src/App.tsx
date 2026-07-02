import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Factory,
  FileText,
  FileUp,
  Filter,
  Loader2,
  MapPin,
  Radio,
  Search,
  Send,
  ShieldAlert,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { api, type ChatResponse, type DashboardMetrics, type Incident, type IncidentCreate, type Notification, type SafetyDocument, type Severity } from "./api";
import { Badge, Button, Card, Input, Select, Textarea } from "./components/ui";
import { cn } from "./lib/utils";

type Page = "dashboard" | "assistant" | "incidents" | "knowledge" | "notifications";
type Role = "Employee" | "Safety Manager";

const nav = [
  { id: "dashboard" as const, label: "Dashboard", description: "Operational overview", icon: BarChart3 },
  { id: "assistant" as const, label: "AI Assistant", description: "Policy Q&A", icon: Bot },
  { id: "incidents" as const, label: "Incidents", description: "Report and review", icon: ClipboardList },
  { id: "knowledge" as const, label: "Knowledge Base", description: "Safety documents", icon: BookOpen },
  { id: "notifications" as const, label: "Notifications", description: "Alerts and tasks", icon: Bell },
];

const pageCopy: Record<Page, { eyebrow: string; title: string; description: string }> = {
  dashboard: {
    eyebrow: "Safety command center",
    title: "Operational Safety Dashboard",
    description: "Track incidents, severity, locations, and near-miss trends across active worksites.",
  },
  assistant: {
    eyebrow: "AI safety assistant",
    title: "Ask Safety Questions",
    description: "Get source-grounded safety guidance from your workplace knowledge base.",
  },
  incidents: {
    eyebrow: "Incident management",
    title: "Report and Review Incidents",
    description: "Capture events, immediate controls, equipment involved, and escalation signals.",
  },
  knowledge: {
    eyebrow: "Controlled documents",
    title: "Safety Knowledge Base",
    description: "Search policies, procedures, compliance guides, and incident response playbooks.",
  },
  notifications: {
    eyebrow: "Safety alerts",
    title: "Notifications",
    description: "Review unread alerts and follow-up tasks created from safety workflows.",
  },
};

const severityTone: Record<Severity, "neutral" | "warning" | "danger" | "critical"> = {
  Low: "neutral",
  Medium: "warning",
  High: "danger",
  Critical: "critical",
};

const chartColors = ["#1f4e79", "#f97316", "#facc15", "#dc2626", "#64748b"];

export function App() {
  const [page, setPage] = useState<Page>("dashboard");
  const [role, setRole] = useState<Role>("Employee");
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [documents, setDocuments] = useState<SafetyDocument[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadData() {
    try {
      setError("");
      const [metricsData, incidentData, documentData, notificationData] = await Promise.all([
        api.metrics(),
        api.incidents(),
        api.documents(),
        api.notifications(),
      ]);
      setMetrics(metricsData);
      setIncidents(incidentData);
      setDocuments(documentData);
      setNotifications(notificationData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load API data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadData();
  }, []);

  const unread = notifications.filter((item) => !item.read).length;
  const activePage = pageCopy[page];

  return (
    <div className="min-h-screen bg-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-72 bg-navy-900 text-white shadow-2xl lg:flex lg:flex-col">
        <div className="border-b border-white/10 px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-safety-orange text-white shadow-lg shadow-orange-950/20">
            <Factory size={22} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-200">Enterprise Safety</p>
              <h1 className="text-lg font-bold">Workplace Assistant</h1>
            </div>
          </div>
          <div className="mt-5 rounded-lg border border-white/10 bg-white/5 p-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">Current role</p>
            <p className="mt-1 text-sm font-bold">{role}</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={cn(
                  "group flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition hover:bg-white/10",
                  page === item.id && "bg-white text-navy-900 shadow-lg shadow-black/10",
                )}
                onClick={() => setPage(item.id)}
              >
                <span className={cn("flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-orange-200", page === item.id && "bg-orange-50 text-safety-orange")}>
                  <Icon size={18} />
                </span>
                <span>
                  <span className="block text-sm font-bold">{item.label}</span>
                  <span className={cn("block text-xs text-slate-300", page === item.id && "text-slate-500")}>{item.description}</span>
                </span>
                {item.id === "notifications" && unread > 0 && (
                  <span className="ml-auto rounded-full bg-safety-orange px-2 py-0.5 text-xs font-bold text-white">{unread}</span>
                )}
              </button>
            );
          })}
        </nav>
        <div className="border-t border-white/10 p-4">
          <div className="rounded-lg bg-white/5 p-3 text-xs leading-5 text-slate-300">
            <p className="font-bold text-white">Emergency reminder</p>
            <p>Use site emergency procedures and local emergency services for immediate danger.</p>
          </div>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="flex min-h-20 flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-widest text-safety-orange">{activePage.eyebrow}</p>
              <h2 className="mt-1 text-2xl font-bold text-navy-900">{activePage.title}</h2>
              <p className="mt-1 max-w-3xl text-sm text-slate-500">{activePage.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <Select value={role} onChange={(event) => setRole(event.target.value as Role)} aria-label="Role selector" className="w-44 bg-slate-50 font-semibold">
                <option>Employee</option>
                <option>Safety Manager</option>
              </Select>
              <button
                onClick={() => setPage("notifications")}
                className="relative flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white text-navy-900 shadow-sm transition hover:border-safety-orange hover:text-safety-orange"
                aria-label="Open notifications"
              >
                <Bell size={18} />
                {unread > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-safety-orange px-1.5 text-xs font-bold text-white">{unread}</span>}
              </button>
            </div>
          </div>
          <div className="flex gap-1 overflow-x-auto border-t border-slate-100 px-4 py-2 lg:hidden">
            {nav.map((item) => (
              <button key={item.id} onClick={() => setPage(item.id)} className={cn("whitespace-nowrap rounded-md px-3 py-2 text-sm font-semibold", page === item.id ? "bg-navy-800 text-white" : "text-slate-600")}>
                {item.label}
              </button>
            ))}
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8">
          {error && <Card className="mb-4 border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</Card>}
          {loading ? (
            <div className="flex h-80 items-center justify-center text-slate-500">
              <Loader2 className="mr-2 animate-spin" size={20} /> Loading safety workspace
            </div>
          ) : (
            <>
              {page === "dashboard" && metrics && <Dashboard metrics={metrics} />}
              {page === "assistant" && <Assistant role={role} />}
              {page === "incidents" && <Incidents role={role} incidents={incidents} onCreated={loadData} />}
              {page === "knowledge" && <KnowledgeBase documents={documents} />}
              {page === "notifications" && <Notifications items={notifications} onChange={loadData} />}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

function Dashboard({ metrics }: { metrics: DashboardMetrics }) {
  const kpis: { label: string; value: number; detail: string; Icon: LucideIcon; tone: string }[] = [
    { label: "Total Incidents", value: metrics.total_incidents, detail: "All reported events", Icon: ShieldAlert, tone: "bg-blue-50 text-navy-700" },
    { label: "Open Incidents", value: metrics.open_incidents, detail: "Awaiting closure", Icon: ClipboardList, tone: "bg-orange-50 text-safety-orange" },
    { label: "High Severity", value: metrics.high_severity_incidents, detail: "High and critical", Icon: AlertTriangle, tone: "bg-red-50 text-safety-red" },
    { label: "Near Misses", value: metrics.near_misses, detail: "Leading indicators", Icon: CheckCircle2, tone: "bg-yellow-50 text-yellow-700" },
  ];
  const analyticsPrompts = [
    "Which site had the most incidents this month?",
    "Show high severity incidents by location",
    "What are the top recurring hazards?",
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 xl:grid-cols-[360px_1fr]">
        <Card className="border-blue-200 bg-blue-50 p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-800 text-white">
              <BarChart3 size={19} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-navy-700">Analytics layer</p>
              <h3 className="mt-1 text-base font-bold text-navy-900">Databricks Genie Space</h3>
              <p className="mt-1 text-sm leading-5 text-slate-600">Local charts use POC metrics; production analytics can route natural-language questions to Genie.</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Natural-language analytics prompts</p>
              <h3 className="mt-1 text-base font-bold text-navy-900">Ask safety analytics questions in production</h3>
            </div>
            <Badge tone="neutral">Genie-ready</Badge>
          </div>
          <div className="mt-4 grid gap-2 md:grid-cols-3">
            {analyticsPrompts.map((prompt) => (
              <div key={prompt} className="rounded-md border border-slate-200 bg-slate-50 p-3 text-sm font-semibold leading-5 text-slate-700">
                {prompt}
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map(({ label, value, detail, Icon, tone }) => (
          <Card key={label} className="overflow-hidden border-slate-200">
            <div className="h-1 bg-navy-800" />
            <div className="p-5">
            <div className="flex items-center justify-between">
              <div>
                  <p className="text-sm font-bold text-slate-500">{label}</p>
                <p className="mt-2 text-3xl font-bold text-navy-900">{value}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-400">{detail}</p>
              </div>
                <div className={cn("flex h-11 w-11 items-center justify-center rounded-lg", tone)}>
                <Icon size={22} />
              </div>
            </div>
            </div>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        <ChartCard className="xl:col-span-2" title="Monthly Incident Trend" description="Reported incidents by month">
          <LineViz data={metrics.monthly_trend} />
        </ChartCard>
        <ChartCard title="Severity Breakdown" description="Distribution by severity">
          <PieViz data={metrics.severity_breakdown} />
        </ChartCard>
        <ChartCard title="Incidents by Type" description="Event categories">
          <BarViz data={metrics.incidents_by_type} />
        </ChartCard>
        <ChartCard className="xl:col-span-2" title="Incidents by Location" description="Site and work area concentration">
          <BarViz data={metrics.incidents_by_location} />
        </ChartCard>
      </div>
    </div>
  );
}

function ChartCard({ title, description, className, children }: { title: string; description: string; className?: string; children: React.ReactNode }) {
  return (
    <Card className={cn("p-5", className)}>
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-navy-900">{title}</h3>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
        <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-bold uppercase tracking-wide text-slate-500">POC DATA</span>
      </div>
      <div className="h-72">{children}</div>
    </Card>
  );
}

function BarViz({ data }: { data: { name: string; value: number }[] }) {
  return <ResponsiveContainer><BarChart data={data} margin={{ left: 8, right: 8, bottom: 16 }}><CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" tick={{ fontSize: 12 }} interval={0} angle={-8} textAnchor="end" height={52} /><YAxis allowDecimals={false} tick={{ fontSize: 12 }} /><Tooltip cursor={{ fill: "#f8fafc" }} /><Bar dataKey="value" fill="#1f4e79" radius={[5, 5, 0, 0]} /></BarChart></ResponsiveContainer>;
}

function LineViz({ data }: { data: { month: string; incidents: number }[] }) {
  return <ResponsiveContainer><LineChart data={data} margin={{ left: 8, right: 20, top: 8, bottom: 8 }}><CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" vertical={false} /><XAxis dataKey="month" tick={{ fontSize: 12 }} /><YAxis allowDecimals={false} tick={{ fontSize: 12 }} /><Tooltip /><Line type="monotone" dataKey="incidents" stroke="#f97316" strokeWidth={3} dot={{ r: 4, fill: "#f97316" }} activeDot={{ r: 6 }} /></LineChart></ResponsiveContainer>;
}

function PieViz({ data }: { data: { name: string; value: number }[] }) {
  return <ResponsiveContainer><PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius={54} outerRadius={92} paddingAngle={3} label>{data.map((_, index) => <Cell key={index} fill={chartColors[index % chartColors.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer>;
}

function Assistant({ role }: { role: Role }) {
  const suggestions = ["What PPE is required for solvent transfer?", "How should I report a near miss?", "What are the lockout tagout steps?"];
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<{ author: "user" | "assistant"; text: string; response?: ChatResponse }[]>([]);
  const [busy, setBusy] = useState(false);

  async function send(text = question) {
    if (!text.trim()) return;
    setBusy(true);
    setMessages((items) => [...items, { author: "user", text }]);
    setQuestion("");
    try {
      const response = await api.chat(text, role);
      setMessages((items) => [...items, { author: "assistant", text: response.answer, response }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <Card className="flex min-h-[660px] flex-col overflow-hidden">
        <div className="border-b border-slate-200 bg-navy-900 px-5 py-4 text-white">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-safety-orange">
                <Sparkles size={20} />
              </div>
              <div>
                <h3 className="font-bold">Safety Knowledge Assistant</h3>
                <p className="text-sm text-slate-300">Role-aware RAG workflow with cited safety documents. Local demo uses POC responses.</p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold uppercase tracking-wide text-orange-100">
              <Bot size={15} />
              Powered by Databricks Agent Bricks: Knowledge Assistant
            </div>
          </div>
        </div>
        <div className="border-b border-yellow-200 bg-yellow-50 px-5 py-3 text-sm font-semibold text-yellow-900">
          For emergencies, call local emergency services and follow site emergency procedures immediately.
        </div>
        <div className="flex-1 space-y-4 overflow-auto bg-slate-50 p-5">
          {messages.length === 0 && (
            <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center">
              <Bot className="mx-auto text-safety-orange" size={30} />
              <p className="mt-3 text-sm font-semibold text-navy-900">Ask a safety question to receive a grounded answer.</p>
              <p className="mt-1 text-sm text-slate-500">Sources will appear as document cards below each assistant response.</p>
            </div>
          )}
          {messages.map((message, index) => <ChatBubble key={index} message={message} />)}
        </div>
        <div className="flex gap-2 border-t border-slate-200 bg-white p-4">
          <Input value={question} onChange={(event) => setQuestion(event.target.value)} onKeyDown={(event) => event.key === "Enter" && void send()} placeholder="Ask about PPE, incidents, equipment, or compliance" className="flex-1" />
          <Button onClick={() => void send()} disabled={busy}><Send size={16} /> Send</Button>
        </div>
      </Card>
      <Card className="p-5">
        <div className="flex items-center gap-2">
          <Radio size={18} className="text-safety-orange" />
          <h3 className="text-base font-bold text-navy-900">Suggested Questions</h3>
        </div>
        <p className="mt-2 text-sm text-slate-500">Use these prompts to demo document-grounded safety guidance.</p>
        <div className="mt-4 space-y-2">
          {suggestions.map((item) => <button key={item} onClick={() => void send(item)} className="w-full rounded-md border border-slate-200 bg-white p-3 text-left text-sm font-semibold text-slate-700 transition hover:border-safety-orange hover:bg-orange-50">{item}</button>)}
        </div>
        <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Assistant mode</p>
          <p className="mt-1 text-sm font-semibold text-navy-900">{role}</p>
          <p className="mt-2 text-sm text-slate-500">Local demo responses are generated from POC safety data. In production, this workflow connects to Databricks Agent Bricks Knowledge Assistant.</p>
        </div>
      </Card>
    </div>
  );
}

function ChatBubble({ message }: { message: { author: "user" | "assistant"; text: string; response?: ChatResponse } }) {
  const displayText = message.response ? message.response.answer : message.text;
  const sources = message.response?.sources ?? [];

  return (
    <div className={cn("rounded-lg p-4 text-sm shadow-sm", message.author === "user" ? "ml-auto max-w-2xl bg-navy-800 text-white" : "max-w-4xl border border-slate-200 bg-white")}>
      <div className="mb-2 flex items-center gap-2">
        <span className={cn("flex h-7 w-7 items-center justify-center rounded-md", message.author === "user" ? "bg-white/10" : "bg-orange-50 text-safety-orange")}>
          {message.author === "user" ? <ShieldAlert size={15} /> : <Bot size={15} />}
        </span>
        <span className={cn("text-xs font-bold uppercase tracking-wide", message.author === "user" ? "text-slate-200" : "text-slate-500")}>
          {message.author === "user" ? "You" : "Assistant"}
        </span>
      </div>
      <p>{displayText}</p>
      {sources.length > 0 && (
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {sources.map((source, index) => (
            <div key={`${source.title}-${index}`} className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-700">
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <Badge>Knowledge Source</Badge>
                  <Badge tone="neutral">{source.category}</Badge>
                </div>
                <FileText size={16} className="text-slate-400" />
              </div>
              <p className="mt-2 font-bold text-navy-900">{source.title}</p>
              <p className="mt-1 leading-5">{source.excerpt}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Incidents({ role, incidents, onCreated }: { role: Role; incidents: Incident[]; onCreated: () => Promise<void> }) {
  const [form, setForm] = useState<IncidentCreate>({ location: "", incident_type: "Near Miss", severity: "Medium", description: "", equipment_involved: "", immediate_action: "", reported_by_role: role });
  const [saving, setSaving] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    await api.createIncident({ ...form, reported_by_role: role });
    setForm({ location: "", incident_type: "Near Miss", severity: "Medium", description: "", equipment_involved: "", immediate_action: "", reported_by_role: role });
    await onCreated();
    setSaving(false);
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[440px_1fr]">
      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 bg-white p-5">
          <h3 className="text-base font-bold text-navy-900">Submit Incident</h3>
          <p className="mt-1 text-sm text-slate-500">High and critical submissions automatically create notifications.</p>
        </div>
        <form onSubmit={submit} className="grid gap-4 p-5">
          <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
            Location
            <Input required placeholder="Plant A - Assembly" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Incident type
              <Select value={form.incident_type} onChange={(e) => setForm({ ...form, incident_type: e.target.value })}><option>Near Miss</option><option>Slip / Trip</option><option>Equipment</option><option>Chemical Exposure</option><option>Ergonomic</option></Select>
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Severity
              <Select value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value as Severity })}><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></Select>
            </label>
          </div>
          <div className="flex flex-wrap gap-2">
            {(["Low", "Medium", "High", "Critical"] as Severity[]).map((severity) => (
              <button
                key={severity}
                type="button"
                onClick={() => setForm({ ...form, severity })}
                className={cn("rounded-md border px-3 py-1.5 text-xs font-bold transition", form.severity === severity ? "border-transparent ring-2 ring-navy-800" : "border-slate-200 bg-white")}
              >
                <Badge tone={severityTone[severity]}>{severity}</Badge>
              </button>
            ))}
          </div>
          <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
            Description
            <Textarea required placeholder="Describe what happened, who was involved, and observed conditions" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
            Equipment involved
            <Input placeholder="Forklift FL-22" value={form.equipment_involved} onChange={(e) => setForm({ ...form, equipment_involved: e.target.value })} />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
            Immediate action
            <Textarea required placeholder="Document stop-work, isolation, first aid, barricades, or supervisor notification" value={form.immediate_action} onChange={(e) => setForm({ ...form, immediate_action: e.target.value })} />
          </label>
          <Button disabled={saving}>{saving ? <Loader2 className="animate-spin" size={16} /> : <ClipboardList size={16} />} Submit Incident</Button>
        </form>
      </Card>
      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200 p-5">
          <div>
            <h3 className="text-base font-bold text-navy-900">Recent Incidents</h3>
            <p className="mt-1 text-sm text-slate-500">Current incident registry.</p>
          </div>
          <Badge tone="neutral">{incidents.length} records</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr><th className="p-4">ID</th><th className="p-4">Location</th><th className="p-4">Type</th><th className="p-4">Severity</th><th className="p-4">Status</th></tr>
            </thead>
            <tbody>
              {incidents.map((item) => (
                <tr key={item.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="p-4 font-bold text-navy-900">{item.id}</td>
                  <td className="p-4"><span className="inline-flex items-center gap-2"><MapPin size={15} className="text-slate-400" />{item.location}</span></td>
                  <td className="p-4">{item.incident_type}</td>
                  <td className="p-4"><Badge tone={severityTone[item.severity]}>{item.severity}</Badge></td>
                  <td className="p-4"><Badge tone={item.status === "Closed" ? "success" : "warning"}>{item.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function KnowledgeBase({ documents }: { documents: SafetyDocument[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", "PPE", "Emergency", "Equipment", "Compliance", "Incident Response"];
  const filtered = useMemo(() => documents.filter((doc) => (category === "All" || doc.category === category) && `${doc.title} ${doc.summary}`.toLowerCase().includes(query.toLowerCase())), [documents, query, category]);

  return (
    <div className="space-y-5">
      <Card className="p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1"><Search className="absolute left-3 top-2.5 text-slate-400" size={18} /><Input className="w-full bg-slate-50 pl-10" placeholder="Search safety documents" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
          <Button className="bg-safety-orange hover:bg-orange-600"><UploadCloud size={16} /> Upload Demo</Button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500"><Filter size={14} /> Category</span>
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm font-semibold transition",
                category === item ? "border-navy-800 bg-navy-800 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-safety-orange hover:text-safety-orange",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </Card>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((doc) => (
          <Card key={doc.id} className="group overflow-hidden transition hover:-translate-y-0.5 hover:border-safety-orange hover:shadow-md">
            <div className="h-1 bg-navy-800" />
            <div className="p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-safety-orange">
                  <FileText size={20} />
                </div>
                <Badge tone={doc.status === "Approved" ? "success" : "warning"}>{doc.status}</Badge>
              </div>
              <Badge tone="neutral">{doc.category}</Badge>
              <h3 className="mt-3 text-base font-bold text-navy-900">{doc.title}</h3>
              <p className="mt-2 min-h-16 text-sm leading-6 text-slate-600">{doc.summary}</p>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500">
                <span className="inline-flex items-center gap-1.5"><CalendarDays size={14} /> {doc.uploaded_date}</span>
                <span>{doc.id}</span>
              </div>
            </div>
          </Card>
        ))}
        {filtered.length === 0 && (
          <Card className="p-8 text-center md:col-span-2 xl:col-span-3">
            <FileUp className="mx-auto text-slate-400" size={28} />
            <p className="mt-3 font-bold text-navy-900">No documents match the current filters.</p>
            <p className="mt-1 text-sm text-slate-500">Try another category or search term.</p>
          </Card>
        )}
      </div>
    </div>
  );
}

function Notifications({ items, onChange }: { items: Notification[]; onChange: () => Promise<void> }) {
  async function markRead(id: string) {
    await api.markNotificationRead(id);
    await onChange();
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <Card key={item.id} className={cn("overflow-hidden", !item.read && "border-orange-200 bg-orange-50/40")}>
          <div className="flex flex-col gap-4 p-5 md:flex-row md:items-start md:justify-between">
            <div className="flex gap-4">
              <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-lg", item.read ? "bg-slate-100 text-slate-500" : "bg-orange-100 text-safety-orange")}>
                <Bell size={19} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2"><Badge tone={severityTone[item.severity]}>{item.severity}</Badge>{!item.read && <Badge tone="warning">Unread</Badge>}</div>
                <h3 className="mt-2 text-base font-bold text-navy-900">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{item.message}</p>
                <p className="mt-2 text-xs font-semibold text-slate-500">{new Date(item.created_at).toLocaleString()}</p>
              </div>
            </div>
            {!item.read && <Button onClick={() => void markRead(item.id)} className="bg-white text-navy-900 ring-1 ring-slate-200 hover:bg-slate-50">Mark read</Button>}
          </div>
        </Card>
      ))}
    </div>
  );
}

