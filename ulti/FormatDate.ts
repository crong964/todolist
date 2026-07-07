export function FormatDate(datestring: string) {
  const date = new Date(datestring);
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60 * 1000);
  return local.toISOString().split("T")[0];
}
export function FormatDateTimeLocal(datestring: string) {
  const date = new Date(datestring);
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60 * 1000);
  return local.toISOString().slice(0, 16);
}

export function FormatDateTime(date: Date | string | number): string {
  const d = new Date(date);
  const pad = (num: number) => String(num).padStart(2, "0");
  return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export function GetRemainingDays(deadline: Date | string | number): number {
  const now = new Date();
  const end = new Date(deadline);

  const diff = end.getTime() - now.getTime();

  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
