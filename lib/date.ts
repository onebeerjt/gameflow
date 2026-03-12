export function getSecondsUntil(startTime: string): number {
  const diffMs = new Date(startTime).getTime() - Date.now();
  return Math.max(0, Math.floor(diffMs / 1000));
}

export function formatCountdown(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds].map((value) => value.toString().padStart(2, '0')).join(':');
}

export function isPrimetime(startTime: string): boolean {
  const date = new Date(startTime);
  const hour = date.getHours();
  return hour >= 19 && hour <= 23;
}
