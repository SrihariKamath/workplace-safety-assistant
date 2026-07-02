import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("recharts", () => {
  const Container = ({ children }: { children?: React.ReactNode }) => <div data-testid="chart">{children}</div>;
  const Primitive = ({ children }: { children?: React.ReactNode }) => <div>{children}</div>;

  return {
    ResponsiveContainer: Container,
    BarChart: Primitive,
    Bar: Primitive,
    CartesianGrid: Primitive,
    Cell: Primitive,
    LineChart: Primitive,
    Line: Primitive,
    PieChart: Primitive,
    Pie: Primitive,
    Tooltip: Primitive,
    XAxis: Primitive,
    YAxis: Primitive,
  };
});

import { App } from "./App";

const metrics = {
  total_incidents: 4,
  open_incidents: 3,
  high_severity_incidents: 2,
  near_misses: 1,
  incidents_by_type: [{ name: "Near Miss", value: 1 }],
  incidents_by_location: [{ name: "Plant A", value: 2 }],
  monthly_trend: [{ month: "May", incidents: 4 }],
  severity_breakdown: [{ name: "High", value: 2 }],
};

const incidents = [
  {
    id: "INC-1001",
    location: "Plant A - Assembly",
    incident_type: "Near Miss",
    severity: "Medium",
    description: "Forklift passed close to a walkway.",
    equipment_involved: "Forklift FL-22",
    immediate_action: "Traffic was paused and supervisor was notified.",
    reported_by_role: "Employee",
    status: "Open",
    reported_at: "2026-05-25T12:00:00",
  },
];

const documents = [
  {
    id: "DOC-1",
    title: "PPE Selection Matrix",
    category: "PPE",
    uploaded_date: "2026-01-15",
    status: "Approved",
    summary: "Required eye, hand, hearing, and respiratory protection by work activity.",
  },
];

const notifications = [
  {
    id: "NOT-1",
    title: "Critical incident requires review",
    message: "Chemical exposure at Plant A - Packaging is open.",
    severity: "Critical",
    created_at: "2026-05-25T12:00:00",
    read: false,
    related_incident_id: "INC-1004",
  },
];

function jsonResponse(body: unknown, status = 200) {
  return Promise.resolve({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  } as Response);
}

function mockFetch() {
  return vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
    const url = input.toString();
    const method = init?.method ?? "GET";

    if (url.endsWith("/dashboard/metrics")) return jsonResponse(metrics);
    if (url.endsWith("/documents")) return jsonResponse(documents);
    if (url.endsWith("/notifications")) return jsonResponse(notifications);
    if (url.endsWith("/chat")) {
      return jsonResponse({
        answer:
          "Before handling chemicals, review the SDS and site PPE matrix. Typical controls include chemical-resistant gloves, splash goggles or a face shield, protective clothing, closed-toe safety shoes, and respiratory protection if required by the SDS or site procedure. Confirm ventilation, container labeling, spill readiness, and the process for reporting exposures or spills. Always follow the site-specific SDS, procedure, and supervisor instructions.",
        disclaimer: "For emergencies, call local emergency services.",
        sources: [
          { title: "PPE Selection Matrix", category: "PPE", excerpt: "Required eye, hand, hearing, and respiratory protection by work activity." },
          { title: "Chemical Spill Response Procedure", category: "Emergency", excerpt: "Spill isolation, PPE, cleanup limits, exposure reporting, and supervisor notification." },
        ],
      });
    }
    if (url.endsWith("/incidents") && method === "POST") {
      return jsonResponse({ ...incidents[0], id: "INC-2000", location: "Plant Test Area", severity: "High" }, 201);
    }
    if (url.endsWith("/incidents")) return jsonResponse(incidents);

    return jsonResponse({});
  });
}

async function renderLoadedApp() {
  render(<App />);
  await screen.findByText("Operational Safety Dashboard");
}

beforeEach(() => {
  vi.stubGlobal("fetch", mockFetch());
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("Workplace Safety Assistant frontend", () => {
  it("renders dashboard KPI cards", async () => {
    await renderLoadedApp();

    expect(screen.getByText("Total Incidents")).toBeInTheDocument();
    expect(screen.getByText("Open Incidents")).toBeInTheDocument();
    expect(screen.getByText("High Severity")).toBeInTheDocument();
    expect(screen.getByText("Near Misses")).toBeInTheDocument();
  });

  it("submits valid incident form data", async () => {
    const user = userEvent.setup();
    await renderLoadedApp();

    await user.click(screen.getAllByRole("button", { name: /Incidents/i })[0]);
    await user.type(screen.getByLabelText("Location"), "Plant Test Area");
    await user.click(screen.getByRole("button", { name: /^High$/i }));
    await user.type(screen.getByLabelText("Description"), "A guard was missing during equipment inspection.");
    await user.type(screen.getByLabelText("Equipment involved"), "Press P-12");
    await user.type(screen.getByLabelText("Immediate action"), "Stopped work and notified maintenance.");
    await user.click(screen.getByRole("button", { name: /Submit Incident/i }));

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining("/incidents"),
        expect.objectContaining({ method: "POST" }),
      );
    });
  });

  it("displays backend chat answer and source documents", async () => {
    const user = userEvent.setup();
    await renderLoadedApp();

    await user.click(screen.getAllByRole("button", { name: /AI Assistant/i })[0]);
    await user.type(screen.getByPlaceholderText(/Ask about PPE/i), "What PPE is required?");
    await user.click(screen.getByRole("button", { name: /Send/i }));

    expect(await screen.findByText(/Before handling chemicals, review the SDS and site PPE matrix/i)).toBeInTheDocument();
    expect(screen.getByText("PPE Selection Matrix")).toBeInTheDocument();
    expect(screen.getByText("Chemical Spill Response Procedure")).toBeInTheDocument();
  });

  it("renders unread notification alerts", async () => {
    const user = userEvent.setup();
    await renderLoadedApp();

    await user.click(screen.getByLabelText("Open notifications"));

    expect(await screen.findByText("Critical incident requires review")).toBeInTheDocument();
    expect(screen.getByText("Unread")).toBeInTheDocument();
  });
});
