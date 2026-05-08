import { format } from "date-fns";

/** Chuyển date từ "2025-12-24T01:47:15.731Z" sang "24/12/2025" */
export function formatISOToDDMMYYYY(isoString: string): string {
  if (!isoString) return isoString;
  return format(new Date(isoString), "dd/MM/yyyy");
}

/** Chuyển date từ định dạng YYYY-MM-DD sang DD/MM/YYYY */
export function formatYYYYMMDDToDDMMYYYY(date: string | null | undefined): string {
  if (!date) return "";

  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year}`;
}
