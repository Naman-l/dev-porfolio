export type PostMeta = {
  slug: string;
  title: string;
  /** ISO date, for example "2026-12-30". */
  date: string;
  summary: string;
  minutes: number;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
