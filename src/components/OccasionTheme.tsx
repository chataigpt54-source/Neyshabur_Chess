'use client';

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { getOccasion, type OccasionId } from '@/lib/occasions';
import styles from './OccasionTheme.module.css';

type Theme = {
  title: string;
  text: string;
  bg: string;
  accent: string;
  icon: ReactNode; // روی viewBox 24×24
  fall: boolean;
};

const petals = [0, 72, 144, 216, 288].map((a) => (
  <ellipse key={a} cx="12" cy="6.5" rx="3.6" ry="5" transform={`rotate(${a} 12 12)`} />
));

const THEMES: Record<OccasionId, Theme> = {
  nowruz: {
    title: 'نوروزتان پیروز',
    text: 'سالی سرشار از تندرستی و بازی‌های زیبا برایتان آرزومندیم',
    bg: 'linear-gradient(100deg,#0d4b3f,#17735a 55%,#0d4b3f)', accent: '#ffb7c9', fall: true,
    icon: <>{petals}<circle cx="12" cy="12" r="2.4" fill="#f4c04e" /></>,
  },
  nature: {
    title: 'روز طبیعت خجسته',
    text: 'سیزده‌بدر خوش؛ طبیعت را سبز و پاک نگه داریم',
    bg: 'linear-gradient(100deg,#1f4a1c,#3d7a2a 55%,#1f4a1c)', accent: '#c5e86c', fall: true,
    icon: <path d="M20 3C9 3 4 9 5 17l-2 3 1.5 1L7 18c9 1 14-5 13-15ZM8 16c2-4 5-7 8-8-2 3-5 6-8 8Z" />,
  },
  khayyam: {
    title: 'روز بزرگداشت خیام',
    text: 'گرامی‌داشت حکیم عمر خیام، فرزند بلندآوازهٔ نیشابور',
    bg: 'linear-gradient(100deg,#0c1f4a,#1c3f7c 55%,#0c1f4a)', accent: '#e5c36a', fall: true,
    icon: <><rect x="5" y="5" width="14" height="14" /><rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" /><circle cx="12" cy="12" r="3.5" fill="#1c3f7c" /></>,
  },
  chess: {
    title: 'روز جهانی شطرنج',
    text: '۲۰ ژوئیه؛ روز اندیشه و دوستی بر همهٔ شطرنج‌بازان مبارک',
    bg: 'repeating-conic-gradient(rgba(255,255,255,.06) 0 25%,transparent 0 50%) 0 0/44px 44px,#101418', accent: '#f0c14b', fall: true,
    icon: <path d="M6 22v-3h13v3ZM8 18c0-4 4-5 4-8l-4 2-3-2 5-6V2l3 2c4 1 6 6 4 14Z" />,
  },
  halloween: {
    title: 'هالووین مبارک',
    text: 'امشب مراقب حرکت‌های ترسناک حریف باشید',
    bg: 'linear-gradient(100deg,#1a0f2e,#3c1d5c 55%,#1a0f2e)', accent: '#ff9a2e', fall: true,
    icon: <><path d="M12 6c-7-3-11 3-9 9s6 7 9 5c3 2 7 1 9-5s-2-12-9-9Zm-1-4h3l-1 4h-2Z" /><path d="m6 11 2-3 2 3Zm8 0 2-3 2 3ZM7 14l2.5 1.5L12 14l2.5 1.5L17 14c-2 5-8 5-10 0Z" fill="#1a0f2e" /></>,
  },
  disability: {
    title: 'روز جهانی معلولان',
    text: '۱۲ آذر؛ شطرنج بازی همه است، بی هیچ مرزی',
    bg: 'linear-gradient(100deg,#083b5c,#0b628f 55%,#083b5c)', accent: '#ffd45c', fall: false,
    icon: <path d="M12 21C5 16 2 12.5 2 8.5 2 5.5 4.3 3 7.3 3 9.3 3 11 4 12 5.7 13 4 14.7 3 16.7 3 19.7 3 22 5.500 22 8.5c0 4-3 7.500-10 12.500Z" />,
  },
  newyear: {
    title: 'کریسمس و سال نو میلادی مبارک',
    text: 'برای هم‌وطنان مسیحی و همهٔ شطرنج‌دوستان سالی پربرکت آرزومندیم',
    bg: 'linear-gradient(100deg,#6b1220,#a11d30 55%,#6b1220)', accent: '#ffffff', fall: true,
    icon: <path d="M12 2v20M3.300 7l17.400 10M3.300 17 20.700 7M9 3l3 3 3-3M9 21l3-3 3 3" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" />,
  },
  fitr: {
    title: 'عید سعید فطر مبارک',
    text: 'طاعات و عبادات شما قبول درگاه حق',
    bg: 'linear-gradient(100deg,#062f36,#0f6468 55%,#062f36)', accent: '#f1cf72', fall: true,
    icon: <><path d="M14 2a10 10 0 1 0 7.500 16A9 9 0 0 1 14 2Z" /><path d="m18 6 1.200 2.800L22 10l-2.800 1.200L18 14l-1.200-2.800L14 10l2.800-1.200Z" /></>,
  },
};

const PHOTOS: Partial<Record<OccasionId, { file: string; alt: string }>> = {
  nowruz: { file: 'haftsin', alt: 'سفرهٔ هفت‌سین' },
  newyear: { file: 'tree', alt: 'درخت کریسمس' },
  disability: { file: 'wheelchair', alt: 'شطرنج‌باز روی ویلچر' },
  khayyam: { file: 'khayyam', alt: 'تندیس و آرامگاه خیام' },
};

const Icon = ({ theme, className, style }: { theme: Theme; className: string; style?: CSSProperties }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} style={style}>
    {theme.icon}
  </svg>
);

export default function OccasionTheme() {
  const pathname = usePathname();
  const [id, setId] = useState<OccasionId | null>(null);

  useEffect(() => {
    // برای پیش‌نمایش: ‎?theme=nowruz
    const preview = new URLSearchParams(window.location.search).get('theme');
    const update = () =>
      setId(preview && preview in THEMES ? (preview as OccasionId) : getOccasion());
    update();
    const timer = setInterval(update, 10 * 60 * 1000);
    return () => clearInterval(timer);
  }, [pathname]);

  if (!id || /^\/(admin|referee)/.test(pathname)) return null;
  const theme = THEMES[id];

  const photo = PHOTOS[id];

  return (
    <>
      <aside
        className={photo ? `${styles.stage} ${styles[id]}` : styles.banner}
        style={{ background: photo && id !== 'khayyam' ? undefined : theme.bg, '--accent': theme.accent } as CSSProperties}
      >
        {!photo && <Icon theme={theme} className={styles.mark} />}
        <div className={photo ? styles.words : undefined}>
          <p className={styles.title}>{theme.title}</p>
          <p className={styles.text}>{theme.text}</p>
        </div>
        {!photo && <Icon theme={theme} className={styles.mark} />}
        {photo && (
          <div className={styles.object}>
            <img src={`/occasions/${photo.file}.webp`} alt={photo.alt} />
          </div>
        )}
      </aside>

      {theme.fall && (
        <div className={styles.sky} aria-hidden="true" style={{ color: theme.accent }}>
          {Array.from({ length: 14 }, (_, i) => (
            <Icon
              key={`${id}-${i}`}
              theme={theme}
              className={styles.drop}
              style={{
                left: `${(i * 37 + 5) % 100}%`,
                width: 10 + (i % 4) * 4,
                animationDuration: `${12 + (i % 5) * 3}s`,
                animationDelay: `-${(i * 2.3) % 15}s`,
              }}
            />
          ))}
          {id === 'newyear' && <img src="/occasions/santa.webp" alt="" className={styles.santa} />}
        </div>
      )}
    </>
  );
}
