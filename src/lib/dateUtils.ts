import { format, startOfISOWeek, startOfMonth } from 'date-fns';

export function formatDate(iso: string) {
  return format(new Date(iso), 'd MMM yyyy');
}

export function formatDateTime(iso: string) {
  return format(new Date(iso), 'd MMM yyyy, HH:mm');
}

export function weekBucketKey(iso: string) {
  return format(startOfISOWeek(new Date(iso)), 'yyyy-MM-dd');
}

export function monthBucketKey(iso: string) {
  return format(startOfMonth(new Date(iso)), 'yyyy-MM');
}
