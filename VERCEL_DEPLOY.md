# 🚀 VERCEL GA DEPLOY QILISH - TO'LIQ YO'RIQNOMA

## 📋 BOSQICHLAR REJASI

```
1. GitHub ga yuklash (5-10 daqiqa)
2. Vercel ga deploy qilish (3-5 daqiqa)
```

**JAMI VAQT:** 10-15 daqiqa

---

## QISM 1: GITHUB GA YUKLASH 📤

### **QADAM 1: GitHub ga kiring**

1. Brauzer oching
2. https://github.com/login ga o'ting
3. Login qiling (username: asadovamalika407-hash)

---

### **QADAM 2: Repository ga o'ting**

```
https://github.com/asadovamalika407-hash/incluziv-
```

Agar repository bo'sh bo'lsa: **"uploading an existing file"** ni bosing

Yoki: **"Add file" → "Upload files"** ni bosing

---

### **QADAM 3: Fayllarni yuklash**

Windows Explorer oching:
```
C:\Users\777\Desktop\kiro 5\inclusive-edu
```

#### **Yuklash ketma-ketligi:**

**1️⃣ Birinchi - Asosiy fayllar:**
Drag & drop qiling:
- README.md
- LICENSE
- .gitignore
- BOSHLASH.md
- DATABASE_SCHEMA.sql
- Va boshqa .md/.txt fayllar

Commit message: `Add: Documentation`
**"Commit changes"** bosing

**2️⃣ Ikkinchi - .github:**
- .github papkasini butunlay sudrab tashlang

Commit message: `Add: GitHub templates`
**"Commit changes"** bosing

**3️⃣ Uchinchi - Backend:**
backend/ papkasidan (node_modules dan tashqari):
- src/
- package.json
- tsconfig.json
- nest-cli.json
- .env.example
- .gitignore
- README.md

Commit message: `Add: Backend`
**"Commit changes"** bosing

**4️⃣ To'rtinchi - Frontend:**
frontend/ papkasidan (node_modules, .next dan tashqari):
- src/
- package.json
- next.config.js
- postcss.config.js
- tailwind.config.js
- tsconfig.json
- .env.local.example

Commit message: `Add: Frontend`
**"Commit changes"** bosing

---

### ✅ **GitHub Tayyor!**

Repository tekshirish:
```
https://github.com/asadovamalika407-hash/incluziv-
```

---

---

## QISM 2: VERCEL GA DEPLOY QILISH 🚀

### **QADAM 1: Vercel ga kiring**

1. **Brauzer oching**
2. **Vercel saytiga o'ting:**
   ```
   https://vercel.com
   ```
3. **"Sign Up" yoki "Login"** tugmasini bosing

---

### **QADAM 2: GitHub bilan ulash**

1. **"Continue with GitHub"** tugmasini bosing
2. GitHub login qiling (agar so'ralsa)
3. **"Authorize Vercel"** bosing
4. Barcha ruxsatlarni bering

---

### **QADAM 3: Loyihani import qilish**

1. Vercel dashboard ochiladi
2. **"Add New..." → "Project"** tugmasini bosing
3. Yoki: **"Import Git Repository"** bo'limini toping

---

### **QADAM 4: Repository tanlash**

1. **GitHub repositories** ro'yxati ko'rinadi
2. **"incluziv-"** repositoryni toping
3. **"Import"** tugmasini bosing

---

### **QADAM 5: Sozlamalar** ⚙️

Vercel avtomatik Next.js ni aniqlaydi. Sozlamalarni to'g'irlang:

#### **Framework Preset:**
```
Next.js
```

#### **Root Directory:**
```
frontend
```
**MUHIM:** "frontend" ni tanlang, chunki Next.js shu papkada!

Yoki "Edit" tugmasini bosib:
- Root Directory: `frontend` ni tanlang
- ✅ "Include source files outside of the Root Directory in the Build Step" ni belgilang

#### **Build Command (avtomatik):**
```
npm run build
```

#### **Output Directory (avtomatik):**
```
.next
```

#### **Install Command (avtomatik):**
```
npm install
```

---

### **QADAM 6: Environment Variables** 🔐

**"Environment Variables"** bo'limini oching va qo'shing:

#### **1. API URL:**
```
Name:  NEXT_PUBLIC_API_URL
Value: http://localhost:3000/api/v1
```
(Keyinchalik backend deploy qilgandan keyin yangilaymiz)

#### **2. APP URL:**
```
Name:  NEXT_PUBLIC_APP_URL
Value: https://incluziv.vercel.app
```
(Avtomatik URL beriladi, keyinroq yangilash mumkin)

#### **3. App Name:**
```
Name:  NEXT_PUBLIC_APP_NAME
Value: Inclusive Edu
```

#### **4. Features:**
```
Name:  NEXT_PUBLIC_ENABLE_CHAT
Value: true
```

```
Name:  NEXT_PUBLIC_ENABLE_NOTIFICATIONS
Value: true
```

---

### **QADAM 7: Deploy qilish!** 🎉

1. Barcha sozlamalarni tekshiring
2. **"Deploy"** tugmasini bosing
3. **Kuting!** (2-3 daqiqa)

Deploy jarayoni:
```
⏳ Cloning repository...
⏳ Installing dependencies...
⏳ Building application...
⏳ Deploying...
✅ Deployment ready!
```

---

### **QADAM 8: Tayyor! ✅**

Deploy tugagach:

1. **URL ko'rinadi:**
   ```
   https://incluziv-xxx.vercel.app
   ```
   yoki
   ```
   https://incluziv.vercel.app
   ```

2. **"Visit"** tugmasini bosing
3. **Saytingiz jonli!** 🎉

---

---

## 🔧 MUAMMOLAR VA YECHIMLAR

### ❌ Build xatosi: "Cannot find module"
**Yechim:**
- Root Directory to'g'ri sozlanganini tekshiring: `frontend`
- package.json fayli frontend/ da borligini tekshiring

### ❌ "404 Not Found"
**Yechim:**
- Output Directory: `.next` ga o'zgartirilganini tekshiring
- Build Command: `npm run build` ekanligini tekshiring

### ❌ Environment variables ishlamayapti
**Yechim:**
- Redeploy qiling: Vercel dashboard → Deployments → "..." → "Redeploy"

### ❌ Page loading juda sekin
**Yechim:**
- Vercel avtomatik CDN ishlatadi, bir necha daqiqa kuting

---

---

## 🎯 KEYINGI QADAMLAR

### 1️⃣ Custom Domain qo'shish (optional)

Vercel dashboard → Settings → Domains:
```
incluziv-edu.uz
www.incluziv-edu.uz
```

### 2️⃣ Backend Deploy qilish

Backend uchun **Render.com** yoki **Railway** ishlatamiz:

#### **Render.com ga deploy:**
1. https://render.com ga kiring
2. GitHub bilan ulang
3. **"New Web Service"**
4. Repository: incluziv-
5. Root Directory: `backend`
6. Build Command: `npm install && npm run build`
7. Start Command: `npm run start:prod`
8. Environment Variables qo'shing:
   - DB_HOST
   - DB_PASSWORD
   - JWT_SECRET
9. Deploy

### 3️⃣ Database (PostgreSQL)

**Supabase** yoki **Neon.tech** ishlatamiz:

#### **Supabase:**
1. https://supabase.com ga kiring
2. **"New Project"**
3. Region: Singapore (yaqin)
4. Database password yarating
5. **SQL Editor** ga o'ting
6. DATABASE_SCHEMA.sql faylini copy-paste qiling
7. Run qiling
8. Connection string ni nusxalang
9. Backend environment variables ga qo'shing

---

---

## 📊 DEPLOY HOLATI

### ✅ Frontend (Vercel)
- URL: https://incluziv.vercel.app
- Status: Live
- Build time: 2-3 daqiqa
- Auto-deploy: GitHub push da

### 🔄 Backend (Keyingi)
- Platform: Render.com
- Status: Pending
- URL: https://incluziv-api.onrender.com

### 🔄 Database (Keyingi)
- Platform: Supabase
- Status: Pending
- Type: PostgreSQL

---

---

## 🎉 MUVAFFAQIYAT!

Agar Vercel deploy muvaffaqiyatli bo'lsa:

### ✅ Tekshiring:
1. **URL ishlamoqda:** https://incluziv-xxx.vercel.app
2. **Landing page ko'rinyapti**
3. **Responsive ishlayapti** (mobil, desktop)
4. **Console da xatolar yo'q** (F12 bosing)

### 📸 Screenshot:
- Saytdan screenshot oling
- README.md ga qo'shing
- GitHub ga commit qiling

### 🔗 Link almashish:
- README.md da Vercel linkni qo'shing
- Friends/Portfolio ga qo'shing

---

---

## 💡 MASLAHATLAR

### ⚡ Tezlashtirish:
- ✅ Vercel avtomatik optimize qiladi
- ✅ Image optimization (automatic)
- ✅ CDN (global)
- ✅ SSL/HTTPS (automatic)

### 🔄 Yangilanishlar:
GitHub ga push qilsangiz → Vercel avtomatik deploy qiladi!

```bash
# Keyingi o'zgarishlar uchun:
git add .
git commit -m "Update: ..."
git push origin main
```

Vercel avtomatik:
1. O'zgarishlarni aniqlaydi
2. Build qiladi
3. Deploy qiladi
4. 2-3 daqiqada jonli!

### 🔐 Xavfsizlik:
- ✅ HTTPS avtomatik
- ✅ Environment variables xavfsiz
- ✅ DDoS protection
- ✅ Rate limiting

---

---

## 📞 YORDAM

### Vercel Documentation:
- https://vercel.com/docs

### Next.js Deployment:
- https://nextjs.org/docs/deployment

### Vercel Support:
- https://vercel.com/support

---

---

## 🎊 YAKUNIY XULOSA

### 1. GitHub ga yuklang ✅
### 2. Vercel ga import qiling ✅
### 3. Root Directory: `frontend` ✅
### 4. Environment variables qo'shing ✅
### 5. Deploy qiling! ✅

---

**Omad! 🚀**

Saytingiz bir necha daqiqada jonli bo'ladi!

```
https://incluziv.vercel.app
```

---

**Muallif:** Kiro AI Assistant  
**Sana:** 11 Iyun 2026  
**Version:** 1.0.0
