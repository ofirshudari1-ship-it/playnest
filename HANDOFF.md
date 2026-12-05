# HANDOFF — Playnest v3.22.0

## מצב נוכחי
- גרסה 3.22.1, tsc נקי, 102 בדיקות. ענף `master`. סריקה אמיתית על המחשב: 19 משחקים, בלי קובצי התקנה.
- הושלמו: פלטת פקודות (Ctrl+K), אשף 3 שלבים עם סריקה אוטומטית, הגדרות בלשוניות + חיפוש, כיסוי חינמי מ-Steam CDN, זוהר צבע-דומיננטי בכרטיסים, התקנה בלי דף תיקייה.

## שינויים והחלטות
- Ctrl+K עבר לפלטה; חיפוש -> Ctrl+F (כדי לא לשבור קיצור קיים בלי מקום לפלטה).
- לא הפכנו את ה-NSIS ל-oneClick: הוא מבטל בחירת שפה (עברית/אנגלית) ואת הודעת מחיקת הנתונים.
- חיפוש בהגדרות עובד על טקסט ה-DOM של `.field` (פשוט, לא אינדקס).

## משימות פתוחות
- [x] מצב Focus בסיסי (פלטה -> Big Picture); נותר ניווט שלט ייעודי.
- [ ] בדיקת ויזואלית ידנית של האשף/פלטה/הגדרות (לא אומתה בדפדפן).
- [ ] לבנות `npm run dist` ולהעלות Release.
- [ ] מקורות כיסוי חינמיים נוספים לא-Steam.

- [ ] ביקורת עיצוב (3.22.4): dialogs בלי focus trap, `left/right` במקום logical props, מתג כפול ב-CSS, empty states בלי פעולה, skeleton רק לכריכות, ניווט grid עם roving tabindex, זהות ויזואלית (פונט עברי + הפחתת גרדיאנטים).
- [ ] חיפוש בהגדרות לא מסתיר כותרות סקשן ריקות; `pickMainExe` עושה statSync סינכרוני.

## חסמים וחוב טכני
- git push נכשל 403 — צריך `gh auth login` ואז `git push origin master` (גרסאות 3.22.0–3.22.4 מקומיות).
- claude-mem לא שומר זיכרון (נדרש `/login`).
- באנר ה-API key עדיין מוצג; כדאי להסתיר אותו כשיש כיסוי מ-Steam.

Review HANDOFF.md to resume

## אתר שיווק (4.12.2026)
- קוד: `website/index.html` (סטטי, בלי build). אתר גלילה: שדה אריחים אחד שמסתדר לפי progress, pan אופקי, stack, wipe.
- חי: https://playnest-site.ofirshudari1.workers.dev (פריסה: `npx wrangler deploy --assets website --name playnest-site --compatibility-date 2026-12-01` מתוך `מוצרים/PC-Software/Playnest`).
- פתוח: כפתור ההורדה מצביע ל-releases/latest ועדיין אין Release (`npm run dist` + העלאה). דומיין מותאם. גרסת EN. סרטון תדמית.

---

## עדכון 2026-12-04 (סבב release-checklist + system-upgrade + secrets)

**מצב:** 3.22.10 מסונכרן (version.json, package.json, שם המתקין, CHANGELOG, release v3.22.10 קיים).
**בדיקות:** `npm test` = 102/102 עברו.
**שינויים:** ערכי fallback סטטיים בדפי הנחיתה (`site/landing-page.html`, `landing-page.he.html`) היו v3.21.1, עודכנו ל-v3.22.10 (JS מעדכן דינמית, זה רק גיבוי כשאין רשת).
**פתוח:** 1) אין `RELEASE-CHECKLIST.md`/`DELETIONS.md`. 2) `SPEC.md` מפנה לגרסאות ישנות (היסטורי). 3) תיקיות `.wrangler`, `.impeccable` בשורש: מועמדי ניקוי (לא נמחקו).
**סודות:** סריקת מקורות (AWS/Google/Anthropic/OpenAI/GitHub/Slack/מפתחות פרטיים/ערכי key=secret) ללא ממצאים אמיתיים; אין `.env`/pfx/pem במעקב git; סריקת בתים של קובץ ההתקנה נקייה (חלשה: הקובץ דחוס).

Review HANDOFF.md to resume
