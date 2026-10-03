# הקשחת Supabase — Stream line

## ידני (Dashboard)

1. **Leaked password protection**  
   Authentication → Settings → הפעל "Prevent use of leaked passwords".

2. **אזור DB (סידני → אירופה)**  
   נתוני ילדים והצהרות בריאות — לבדוק מול עו"ד תיקון 13.  
   העברת פרויקט דורשת פרויקט חדש ב-`eu-central-1` + migration — לא אוטומטי.

3. **סיבוב מפתחות**  
   אם היסטוריית Git הכילה מפתחות (למשל ב-`SETUP.md` ישן): Settings → API → Rotate anon/service keys, עדכון Vercel + GitHub secrets.

## RPC ו-SECURITY DEFINER

האפליקציה משתמשת ב-`anon` + RPC (שער QR, פורטל הורה, לידים).  
אזהרות "Public Can Execute SECURITY DEFINER" צפויות — הלוגיקה חייבת לבדוק הרשאות **בתוך** הפונקציה.  
לא לבטל EXECUTE ל-`anon` בלי לבדוק כל flow ב-E2E.

## RLS — טבלאות portal

טבלאות `portal_*` נגישות בעיקר דרך RPC.  
מיגרציה `20261003120000_portal_rls_policies.sql` מוסיפה policies שחוסמות גישה ישירה מ-`authenticated`/`anon`.
