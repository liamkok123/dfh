# LK – אנחנו בונים אתרים

אתר תדמית בעברית (RTL) לעסק LK – בנייה ועיצוב אתרים. האתר עצמו משמש
כדוגמה ליכולת ולאיכות העבודה.

נבנה עם Next.js 14 (App Router), TypeScript, Tailwind CSS ו-Framer Motion
(אנימציות מינימליות בלבד).

## הרצה מקומית

```bash
npm install
npm run dev
```

פתחו את [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # בנייה לפרודקשן
npm run start   # הרצת הבנייה
npm run lint    # בדיקת lint
```

## מבנה הפרויקט

```
app/
  layout.tsx          Layout ראשי – RTL, פונט, ניווט, פוטר
  page.tsx             עמוד ראשי
  globals.css          עיצוב בסיסי, משתני צבע למצב כהה/בהיר
  about/page.tsx       עמוד אודות
  contact/page.tsx     עמוד צור קשר
  not-found.tsx        עמוד 404
  sitemap.ts           מפת אתר
  robots.ts            robots.txt
  icon.tsx             פאביקון דינמי

components/
  layout/
    navbar.tsx         ניווט עליון + מתג כהה/בהיר
    footer.tsx         פוטר עם פרטי קשר
  sections/
    hero.tsx             כותרת ראשית
    services.tsx         מה אנחנו בונים
    value-points.tsx     איך אתר עוזר לעסק לצמוח
    why-us.tsx           למה לבחור ב-LK (מחיר אישי, ליווי)
    cta-strip.tsx        פס קריאה לפעולה
    about-content.tsx    תוכן עמוד אודות
    contact-content.tsx  תוכן עמוד צור קשר
  ui/
    logo.tsx           לוגו (מתחלף לפי מצב כהה/בהיר)
    reveal.tsx         אנימציית כניסה עדינה בגלילה
  theme-provider.tsx   ניהול מצב כהה/בהיר

lib/
  data.ts              כל תכני האתר בעברית
  utils.ts             פונקציות עזר

public/
  logo-full.png          לוגו מלא – מצב בהיר
  logo-full-dark.png      לוגו מלא – מצב כהה
  logo-icon.png           סימן בלבד – מצב בהיר
  logo-icon-dark.png       סימן בלבד – מצב כהה
```

## עדכון תוכן

כל הטקסטים נמצאים ב-`lib/data.ts` – כולל פרטי קשר, תיאורי שירותים, טקסטי
"למה לבחור בנו" ותוכן עמוד האודות. עדכון הקובץ הזה משנה את התוכן בכל
האתר בלי לגעת בקומפוננטות.

## פרטי קשר

טלפון: 055-669-3820
אימייל: liamroshiozkiy@gmail.com

## פריסה ל-Vercel

לא נדרשים משתני סביבה.

1. דחפו את הפרויקט לריפו ב-GitHub.
2. גשו ל-[vercel.com/new](https://vercel.com/new) וייבאו את הריפו.
3. Vercel מזהה אוטומטית Next.js – אין צורך בשינוי הגדרות.
4. לחצו Deploy.
5. (אופציונלי) הוסיפו דומיין מותאם ב-Settings → Domains, ועדכנו את
   `metadataBase` ב-`app/layout.tsx` וכן את הכתובות ב-`app/sitemap.ts`
   ו-`app/robots.ts`.
