// تاریخ مناسبت‌ها؛ همه بر اساس وقت تهران و خودکار برای هر سال
export type OccasionId =
  | 'nowruz' | 'nature' | 'khayyam' | 'chess'
  | 'halloween' | 'disability' | 'newyear' | 'fitr';

// عید فطر طبق تقویم رسمی ایران (سال-ماه-روز شمسی). هر سال می‌توانید اضافه کنید.
// برای سال‌هایی که اینجا نیستند، تقویم قمری ام‌القری استفاده می‌شود (ممکن است یک روز اختلاف داشته باشد).
const FITR: Record<number, [number, number]> = {
  1405: [12, 19], // ۱۰ مارس ۲۰۲۷
  1406: [12, 8],  // ۲۷ فوریه ۲۰۲۸
};

function parts(date: Date, calendar: string) {
  const list = new Intl.DateTimeFormat(`en-US-u-ca-${calendar}`, {
    timeZone: 'Asia/Tehran', year: 'numeric', month: 'numeric', day: 'numeric',
  }).formatToParts(date);
  const get = (t: string) => parseInt(list.find((p) => p.type === t)?.value ?? '0', 10);
  return { y: get('year'), m: get('month'), d: get('day') };
}

const DAY = 86_400_000;

function isFitr(now: Date) {
  // روز عید و فردای آن
  return [now, new Date(now.getTime() - DAY)].some((day, i) => {
    const p = parts(day, 'persian');
    const fixed = FITR[p.y];
    if (fixed) return p.m === fixed[0] && p.d === fixed[1];
    const h = parts(now, 'islamic-umalqura');
    return i === 0 && h.m === 10 && h.d <= 2;
  });
}

export function getOccasion(now = new Date()): OccasionId | null {
  const fa = parts(now, 'persian');
  const g = parts(now, 'gregory');
  const tomorrow = parts(new Date(now.getTime() + DAY), 'persian');

  // ترتیب = اولویت در صورت هم‌زمانی
  if (isFitr(now)) return 'fitr';
  if (fa.m === 1 && fa.d === 13) return 'nature';
  if ((fa.m === 1 && fa.d <= 12) || (tomorrow.m === 1 && tomorrow.d === 1)) return 'nowruz';
  if (fa.m === 2 && (fa.d === 27 || fa.d === 28)) return 'khayyam';
  if (g.m === 7 && (g.d === 19 || g.d === 20)) return 'chess';
  if (g.m === 10 && g.d >= 30) return 'halloween';
  if (g.m === 12 && g.d === 3) return 'disability';
  if ((g.m === 12 && g.d >= 24) || (g.m === 1 && g.d <= 2)) return 'newyear';
  return null;
}
