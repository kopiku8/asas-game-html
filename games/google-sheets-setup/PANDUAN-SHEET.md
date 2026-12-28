# Panduan Sambung Google Sheets (Kuiz Kilat Online)

Ikuti 5 langkah mudah ini supaya semua markah kawan-kawan dalam kelas masuk **LIVE** ke satu Google Sheet percuma!

1. Buka [sheets.google.com](https://sheets.google.com) → cipta **Blank spreadsheet** baru dan namakan `Skor Kuiz Kilat`.
2. Klik menu **Extensions → Apps Script**.
3. Padam kod asal `myFunction()`, kemudian salin & tampal seluruh kod dari fail [`Code.gs`](./Code.gs). Tekan ikon **Save (💾)**.
4. Tekan **Deploy → New deployment**:
   - Pilih jenis (**Select type**): **Web app**
   - **Execute as:** *Me*
   - **Who has access:** *Anyone*
   - Tekan **Deploy** dan benarkan kebenaran akaun Google anda (*Authorize access*).
5. Salin **Web app URL** (tamat dengan `/exec`), kemudian buka game **Kuiz Kilat Online**, klik **⚙️ URL Sheet**, tampal URL tersebut dan tekan **Simpan & Sambung**!

> **Nota Keselamatan:** `LockService` dalam `Code.gs` memastikan data tidak bertindih walaupun 30 pelajar menghantar skor serentak! Jika URL belum diisi, game tetap berjalan menggunakan **Mod Demo Lokal** (`localStorage`).
