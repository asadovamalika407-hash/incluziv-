# 🚀 GITHUB GA DEPLOY QILISH YO'RIQNOMASI

## 📋 BOSQICHMA-BOSQICH YO'RIQNOMA

### 1️⃣ GIT O'RNATISH

#### Windows uchun:
1. **Git yuklab olish:**
   - Sayt: https://git-scm.com/download/win
   - Yoki: https://gitforwindows.org/

2. **Git o'rnatish:**
   - Yuklab olingan faylni ishga tushiring
   - "Next" tugmalarini bosing (standart sozlamalar yetarli)
   - O'rnatish tugagach, kompyuterni qayta ishga tushiring

3. **Git tekshirish:**
   ```bash
   git --version
   ```
   Natija: `git version 2.x.x` ko'rinishida bo'lishi kerak

---

### 2️⃣ GIT SOZLASH

Terminal (CMD yoki PowerShell) ni oching va quyidagilarni kiriting:

```bash
# Ismingizni sozlash
git config --global user.name "asadovamalika407-hash"

# Emailingizni sozlash
git config --global user.email "sizning-emailingiz@example.com"
```

---

### 3️⃣ LOYIHANI GIT GA TAYYORLASH

#### Loyiha papkasiga o'tish:
```bash
cd "C:\Users\777\Desktop\kiro 5\inclusive-edu"
```

#### Git repository yaratish:
```bash
# Git repository boshlash
git init

# Barcha fayllarni qo'shish
git add .

# Birinchi commit yaratish
git commit -m "Initial commit: Inclusive Education Platform"
```

---

### 4️⃣ GITHUB GA ULASH

#### A) GitHub repository tayyor bo'lsa:

```bash
# Remote repository qo'shish
git remote add origin https://github.com/asadovamalika407-hash/incluziv-.git

# Branch nomini o'zgartirish (agar kerak bo'lsa)
git branch -M main

# GitHub ga push qilish
git push -u origin main
```

#### B) Agar xatolik chiqsa (repository allaqachon mavjud):

```bash
# Avvalgi remote ni o'chirish
git remote remove origin

# Yangi remote qo'shish
git remote add origin https://github.com/asadovamalika407-hash/incluziv-.git

# Force push qilish
git push -u origin main --force
```

---

### 5️⃣ GITHUB AUTHENTICATION

Agar parol so'ralsa:

#### Variant 1: Personal Access Token (PAT)
1. GitHub ga kiring: https://github.com
2. Settings → Developer settings → Personal access tokens → Tokens (classic)
3. "Generate new token (classic)" bosing
4. Tokenga nom bering: "Inclusive Edu Deploy"
5. Scope: "repo" ni belgilang
6. Token yarating va nusxalang
7. Push qilayotganda parol o'rniga token kiriting

#### Variant 2: GitHub CLI
```bash
# GitHub CLI o'rnatish
winget install --id GitHub.cli

# GitHub ga login
gh auth login

# Repository ga push qilish
git push -u origin main
```

---

### 6️⃣ KEYINGI YANGILANISHLAR UCHUN

Kelajakda o'zgartirishlar qilganingizda:

```bash
# O'zgarishlarni ko'rish
git status

# O'zgarishlarni staging ga qo'shish
git add .

# Commit yaratish
git commit -m "Yangilanish tavsifi"

# GitHub ga yuborish
git push origin main
```

---

## 🔧 MUHIM FAYLLAR

### `.gitignore` fayli
Quyidagi fayllar GitHub ga yuklanmaydi:
- `node_modules/` - Dependencies
- `.env` - Environment variables
- `dist/`, `build/` - Build fayllar
- `.vscode/`, `.idea/` - IDE sozlamalari

### README.md
Loyiha haqida to'liq ma'lumot:
- Loyiha tavsifi
- O'rnatish yo'riqnomasi
- Texnologiyalar
- Kontakt ma'lumotlari

---

## 📊 LOYIHA STRUKTURASI

```
inclusive-edu/
├── backend/              # NestJS Backend
│   ├── src/
│   │   ├── auth/        # Autentifikatsiya
│   │   ├── users/       # Foydalanuvchilar
│   │   └── ...
│   ├── package.json
│   └── tsconfig.json
├── frontend/            # Next.js Frontend
│   ├── src/
│   │   ├── app/         # Pages
│   │   ├── components/  # Komponentlar
│   │   └── lib/         # Utilities
│   ├── package.json
│   └── next.config.js
├── DATABASE_SCHEMA.sql  # Database schema
├── README.md            # Asosiy hujjat
├── .gitignore          # Git ignore rules
└── GITHUB_DEPLOY.md    # Bu fayl
```

---

## 🌐 REPOSITORY MA'LUMOTLARI

- **Repository URL:** https://github.com/asadovamalika407-hash/incluziv-.git
- **Owner:** asadovamalika407-hash
- **Repository name:** incluziv-
- **Branch:** main

---

## ⚠️ MUHIM ESLATMALAR

### 1. Environment Variables
`.env` fayllarini GitHub ga yuklmang!
- Backend uchun: `.env.example` yarating
- Frontend uchun: `.env.local.example` yarating

### 2. Sensitive Data
Quyidagilarni GitHub ga yuklmang:
- Database credentials
- API keys
- JWT secret keys
- Private certificates

### 3. Large Files
Katta fayllar uchun Git LFS ishlatish tavsiya etiladi:
```bash
git lfs install
git lfs track "*.mp4"
git lfs track "*.pdf"
```

---

## 🆘 KENG TARQALGAN XATOLAR

### Xato 1: "remote: Repository not found"
**Yechim:**
```bash
# Repository URL ni tekshiring
git remote -v

# URL ni to'g'rilash
git remote set-url origin https://github.com/asadovamalika407-hash/incluziv-.git
```

### Xato 2: "Permission denied"
**Yechim:**
- Personal Access Token yarating
- SSH key sozlang

### Xato 3: "Updates were rejected"
**Yechim:**
```bash
# Remote o'zgarishlarni tortib olish
git pull origin main --rebase

# Push qilish
git push origin main
```

---

## 📱 GITHUB DESKTOP (OSON YO'L)

Agar terminal bilan ishlash qiyin bo'lsa:

1. **GitHub Desktop yuklab olish:**
   - https://desktop.github.com/

2. **Loyihani qo'shish:**
   - File → Add Local Repository
   - `C:\Users\777\Desktop\kiro 5\inclusive-edu` ni tanlang

3. **Commit va Push:**
   - O'zgarishlarni ko'ring
   - Commit message yozing
   - "Push origin" tugmasini bosing

---

## ✅ TEKSHIRISH

Deploy qilgandan keyin:

1. **GitHub da tekshirish:**
   - https://github.com/asadovamalika407-hash/incluziv-
   - Barcha fayllar ko'rinishini tekshiring

2. **Clone qilib ko'ring:**
   ```bash
   git clone https://github.com/asadovamalika407-hash/incluziv-.git test-clone
   cd test-clone
   ```

3. **README.md tekshirish:**
   - Hujjatlar to'g'ri ko'rinishini tekshiring

---

## 🎯 KEYINGI QADAMLAR

Deploy qilgandan keyin:

1. **README.md yaxshilash**
   - Loyiha tavsifini yozing
   - Screenshot qo'shing
   - Demo link qo'shing

2. **GitHub Pages sozlash** (Frontend uchun)
   - Settings → Pages
   - Source: main branch
   - Folder: /docs yoki /public

3. **Vercel/Netlify ga deploy** (Tavsiya)
   - Frontend uchun: Vercel
   - Backend uchun: Railway/Render

---

## 📞 YORDAM

Agar muammo yuzaga kelsa:
- GitHub Help: https://docs.github.com
- Git Documentation: https://git-scm.com/doc
- Menga yozing!

---

**Omad tilaklar! 🚀**

*Loyihangiz GitHub da jonli ko'rinsin!*
