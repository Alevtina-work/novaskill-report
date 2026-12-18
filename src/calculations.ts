import { operating } from './data'

export function ceilToInt(value: number) {
  return Math.ceil(value)
}

export function staffingModel(
  shiftsPerWeek: 5 | 6,
  reserveRate: number = operating.reserveRate
) {
  const base = operating.dailyUsefulHours * 7 /
    (operating.usefulHoursPerShift * shiftsPerWeek)
  const baseRounded = ceilToInt(base)
  const withReserve = ceilToInt(baseRounded * (1 + reserveRate))
  return { exact: base, base: baseRounded, withReserve }
}

export function shiftStatus(managers: number) {
  const capacity = managers * operating.usefulHoursPerShift
  const difference = capacity - operating.dailyUsefulHours
  return {
    capacity,
    difference,
    hoursPerManager: operating.dailyUsefulHours / managers,
    status: difference < 0 ? 'deficit' : difference < operating.usefulHoursPerShift ? 'balance' : 'reserve',
  } as const
}

export function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${h} ч ${String(m).padStart(2, '0')} мин`
}
