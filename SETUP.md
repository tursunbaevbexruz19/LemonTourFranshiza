# Google Sheets — Franshiza Tab Sozlash

Sizda allaqachon ishlaydigan "Kurs Zayavkalar" tabi bor. Bu yangilangan skript **mavjud tablarni o'zgartirmaydi** — faqat yangi **"Franshiza"** tabini qo'shadi.

---

## 1-Qadam: Apps Script yangilash

1. Google Sheets'ni oching (Klientlar)
2. **Rasshireniya (Extensions)** > **Apps Script** ni bosing
3. **Mavjud kodni to'liq o'chiring** (Ctrl+A > Delete)
4. `google-apps-script-code.gs` faylidagi yangi kodni **to'liq** nusxalab joylashtiring
5. **Ctrl+S** bosib saqlang

## 2-Qadam: Qayta deploy qilish

1. Apps Script ichida: **Deploy** > **Manage deployments**
2. **Qalam (Edit)** belgisini bosing
3. **Version** ni **"New version"** ga o'zgartiring
4. **Deploy** tugmasini bosing
5. URL **o'zgarmaydi** — mavjud kurs formasi ham ishlashda davom etadi

## 3-Qadam: URL ni franchise saytiga qo'shish

1. `script.js` faylini oching
2. Quyidagi qatorni toping:
   ```javascript
   const APPS_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL';
   ```
3. `YOUR_GOOGLE_APPS_SCRIPT_URL` o'rniga **mavjud Apps Script URL**'ni qo'ying
4. Faylni saqlang

## 4-Qadam: Sinov

1. Franchise formani to'ldirib yuboring
2. Google Sheets'da yangi **"Franshiza"** tabi paydo bo'ladi
3. Ma'lumotlar o'sha tabga yoziladi

---

## Muhim eslatma

| Savol | Javob |
|-------|-------|
| Kurs formasi buzilmaydi? | Yo'q. `type: "kurs"` yoki `type` yo'q bo'lsa eski tabga yoziladi |
| Yangi tab qachon yaratiladi? | Birinchi franshiza murojaat kelganda avtomatik yaratiladi |
| URL o'zgaradimi? | Yo'q. Faqat "New version" deploy qiling |
