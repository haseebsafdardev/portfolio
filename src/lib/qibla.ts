export const KAABA = { lat: 21.4225, lng: 39.8262 } as const;

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/** Great-circle bearing (degrees clockwise from true north) from a point to the Kaaba. */
export function qiblaBearing(lat: number, lng: number): number {
  const p1 = rad(lat);
  const p2 = rad(KAABA.lat);
  const dl = rad(KAABA.lng - lng);
  const y = Math.sin(dl) * Math.cos(p2);
  const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
  return (deg(Math.atan2(y, x)) + 360) % 360;
}

/** Smallest angle between two headings, 0–180. */
export function angleDiff(a: number, b: number): number {
  const d = Math.abs((((a - b) % 360) + 360) % 360);
  return d > 180 ? 360 - d : d;
}

/** Index of the next prayer given minutes since midnight; wraps to the first after the last. */
export function nextPrayerIndex(times: number[], nowMinutes: number): number {
  const i = times.findIndex((t) => t > nowMinutes);
  return i === -1 ? 0 : i;
}
