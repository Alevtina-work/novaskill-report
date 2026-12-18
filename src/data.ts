export type Period = 'Июнь' | 'Июль' | 'Август'

export const monthlyData = [
  { month: 'Июнь', warm: 92, hot: 9 },
  { month: 'Июль', warm: 127, hot: 14 },
  { month: 'Август', warm: 176, hot: 18 },
] as const

export const funnelData = {
  warm: [
    { label: 'Начали диалог', value: 64 },
    { label: 'Заказ / первый платёж', value: 18 },
    { label: 'Полная оплата за 14 дней', value: 7 },
  ],
  hot: [
    { label: 'Начали диалог', value: 82 },
    { label: 'Заказ / первый платёж', value: 61 },
    { label: 'Полная оплата за 14 дней', value: 43 },
  ],
} as const

export const operating = {
  eveningShare: 64,
  eveningStart: '18:30',
  eveningEnd: '22:30',
  daysPerWeek: 7,
  launchDays: 2,
  launchAverage: 420,
  launchPeak: 690,
  hotPeak: 86,
  medianFirstTouchMinutes: 520,
  response15m: 6,
  response3h: 34,
  automationFirst: 65,
  vendorHeadcount: 12,
  vendorShiftAverage: 9.2,
  callsPerManager: 96,
  messagesPerManager: 718,
  phoneMinutes: 128,
  activityHours: 6.2,
  dailyUsefulHours: 48,
  usefulHoursPerShift: 7,
  shiftsFiveTwo: 5,
  shiftsSixOne: 6,
  reserveRate: 0.2,
} as const
