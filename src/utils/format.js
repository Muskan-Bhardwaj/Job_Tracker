import { format, parseISO } from 'date-fns';

export function formatDate(value) {
  if (!value) return '-';
  const date = typeof value === 'string' ? parseISO(value) : value;
  return format(date, 'MMM d, yyyy');
}
