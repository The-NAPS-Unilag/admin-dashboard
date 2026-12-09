// API timestamps come without a timezone ("2026-03-01T09:30:00.123456") but
// are written in UTC. Browsers read offset-less strings as local time, so
// treat them as UTC. Date-only values ("2026-03-01") are built from their
// parts, because new Date("2026-03-01") is UTC midnight and shows the
// previous day west of UTC.

const HAS_OFFSET = /(Z|[+-]\d{2}:?\d{2})$/i;

export function parseServerDate(value) {
  if (!value) return null;
  let str = String(value).trim().replace(' ', 'T');
  const dateOnly = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (dateOnly) {
    return new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]));
  }
  str = str.replace(/(\.\d{3})\d+/, '$1'); // Safari: max 3 fraction digits
  if (/^\d{4}-\d{2}-\d{2}T/.test(str) && !HAS_OFFSET.test(str)) str += 'Z';
  const date = new Date(str);
  return Number.isNaN(date.getTime()) ? null : date;
}

export const formatDate = (value) => parseServerDate(value)?.toLocaleDateString() ?? '—';
export const formatDateTime = (value) => parseServerDate(value)?.toLocaleString() ?? '—';
