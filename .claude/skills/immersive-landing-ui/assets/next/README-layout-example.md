# Wiring example (Next.js App Router)

```tsx
// app/[locale]/layout.tsx
import '@/app/globals.css';           // globals.css: @import "tailwindcss"; @import "../styles/motion.css";
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  return (
    <html lang={locale} dir={dir}>
      <body>
        <ScrollProgress dir={dir} />
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}
```

```tsx
// app/[locale]/page.tsx (server component)
import { Hero } from '@/components/sections/Hero';
import { Marquee } from '@/components/motion/Marquee';
import { TiltCard } from '@/components/motion/TiltCard';
```

`lib/utils.ts`:
```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
```
