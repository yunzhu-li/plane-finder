import type { HundredHourForecast } from "../types";

export const defaultHundredHourMaintenanceDays = 7;

const hoursPerDay = 4;
const inspectionIntervalHours = 100;

export function isValidHundredHourMaintenanceDays(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

export function forecastHundredHour(
  currentHoursRemaining: number | null,
  daysAhead: number,
  maintenanceDays: number,
): HundredHourForecast | null {
  if (currentHoursRemaining == null || currentHoursRemaining <= 0) return null;

  // Start maintenance on the first forecast date with no hours remaining.
  const daysUntilFirstMaintenance = Math.ceil(currentHoursRemaining / hoursPerDay);
  if (daysAhead < daysUntilFirstMaintenance) {
    return { state: "before-maintenance", hoursRemaining: currentHoursRemaining - daysAhead * hoursPerDay };
  }

  const flightDays = inspectionIntervalHours / hoursPerDay;
  const dayInCycle = (daysAhead - daysUntilFirstMaintenance) % (maintenanceDays + flightDays);
  if (dayInCycle < maintenanceDays) return { state: "in-maintenance", hoursRemaining: null };

  return {
    state: "after-maintenance",
    hoursRemaining: inspectionIntervalHours - (dayInCycle - maintenanceDays) * hoursPerDay,
  };
}
