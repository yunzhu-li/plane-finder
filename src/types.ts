export type PortalConfig = {
  id: string;
  label: string;
  type: "paperless141";
  proxyBasePath: string;
};

export type PortalCredentials = {
  username: string;
  password: string;
};

export type SearchInput = {
  portalIds: string[];
  credentials: Record<string, PortalCredentials>;
  desiredDate: string;
  startTime: string;
  endTime: string;
  aircraftModel: string;
  hundredHourMaintenanceDays: number;
};

export type StatusLevel = "pending" | "active" | "done" | "error";

export type StatusStep = {
  id: string;
  portalId?: string;
  portalLabel?: string;
  label: string;
  detail?: string;
  level: StatusLevel;
};

export type AircraftSchedule = {
  reg: string;
  type: string;
  cells: ScheduleCell[];
};

export type ScheduleCell = {
  time: string;
  available: boolean;
  label: string;
  title: string;
  rawText: string;
  background: string;
};

export type Squawk = {
  aircraft: string;
  description: string;
  severity: "low" | "medium" | "high";
};

export type FleetStatus = {
  reg: string;
  model: string;
  squawkCount: number | null;
  tach: number | null;
  hobbs: number | null;
  hundredHourDue: number | null;
  hoursToHundredHour: number | null;
  fiftyHourDue: number | null;
  hoursToFiftyHour: number | null;
  annualDue: string;
  transponderDue: string;
  pitotStaticDue: string;
  eltDue: string;
  adFlag: string;
};

export type HundredHourForecast =
  | { state: "before-maintenance" | "after-maintenance"; hoursRemaining: number }
  | { state: "in-maintenance"; hoursRemaining: null };

export type Candidate = {
  portalId: string;
  portalLabel: string;
  aircraft: AircraftSchedule;
  summary?: string;
  score: number;
  viable: boolean;
  reasons: string[];
  requestedStartTime: string;
  requestedEndTime: string;
  requestedMinutes: number;
  availableMinutes: number;
  squawks: Squawk[];
  squawkDetailsLoaded: boolean;
  squawkSkipReason: string | null;
  groundingAlert: boolean;
  inspectionRisk: "unknown" | "low" | "medium" | "high";
  annualOverdue: boolean;
  hundredHourForecast: HundredHourForecast | null;
  fleetStatus: FleetStatus | null;
  notes: string[];
};
