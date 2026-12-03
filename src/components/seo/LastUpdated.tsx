import { INDEXABLE_ROUTES, ROUTES } from '@/lib/routes';

export function formatUpdatedDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function getRouteUpdatedText(path: string): string {
  const route =
    Object.values(ROUTES).find((r) => r.path === path) ||
    INDEXABLE_ROUTES.find((r) => r.path === path);
  const iso = route?.updated || '2026-11-14';
  return `Last updated: ${formatUpdatedDate(iso)}`;
}

export function LastUpdated({ path }: { path: string }) {
  return <>{getRouteUpdatedText(path)}</>;
}

export default LastUpdated;
