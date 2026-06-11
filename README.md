# 🎓 Inclusive Edu Platform

**Imkoniyati cheklangan yoshlar (15-25 yosh) uchun professional online ta'lim platformasi**

---

## ✅ LOYIHA HOLATI - ASOSIY QISM TUGALLANDI!

### ✅ BACKEND - TO'LIQ TAYYOR (25+ fayl)
- ✅ NestJS server konfiguratsiyasi
- ✅ PostgreSQL database schema (20+ jadval)
- ✅ Users module (CRUD, authentication)
- ✅ Auth module (JWT, guards, strategies)
- ✅ API endpoints (Swagger documentation)
- ✅ TypeScript konfiguratsiyasi

### ✅ FRONTEND - ASOSIY QISM TAYYOR (15+ fayl)
- ✅ Next.js 14 app router
- ✅ Tailwind CSS + accessibility styles
- ✅ Authentication pages (login, register)
- ✅ Landing page with full features
- ✅ Student dashboard
- ✅ Header/Footer components
- ✅ API integration layer
- ✅ State management (Zustand)
- ✅ Form validation (Zod + React Hook Form)

### 🔄 KEYINGI BOSQICHLAR
- Teacher, Mentor, Admin dashboards
- Course management pages
- Video player integration
- Chat system UI
- Forum implementation
- Mobile app (Flutter)

---

## 🚀 ISHGA TUSHIRISH

### Talablar
- Node.js 16+
- PostgreSQL 12+
- npm yoki yarn

### 1. Backend Setup

```bash
# Backend papkasiga o'tish
cd backend

# Dependency'larni o'rnatish
npm install

# Environment faylini yaratish
cp .env.example .env

# .env faylini sozlang:
DB_PASSWORD=postgres_parolingiz
JWT_SECRET=random_secret_key

# Database yaratish (PostgreSQL)
createdb inclusive_edu

# Database schema import
psql -U postgres -d inclusive_edu < ../DATABASE_SCHEMA.sql

# Development rejimida ishga tushirish
npm run start:dev
```

✅ Backend: `http://localhost:3000`
📚 API Docs: `http://localhost:3000/api/docs`

### 2. Frontend Setup

```bash
# Frontend papkasiga o'tish
cd frontend

# Dependency'larni o'rnatish
npm install

# Development rejimida ishga tushirish
npm run dev
```

✅ Frontend: `http://localhost:3001`

### 3. TEST HISOBLAR

- **Admin**: admin / password123
- **O'qituvchi**: teacher1 / password123  
- **O'quvchi**: student1 / password123
- **Mentor**: mentor1 / password123

---

## 📋 Loyiha Haqida

Inclusive Edu - 15-25 yoshdagi imkoniyati cheklangan yoshlarning zamonaviy kasblar, IT, tadbirkorlik, xorijiy tillar va boshqa yo'nalishlarda masofaviy ta'lim olishini ta'minlovchi inklyuziv onlayn platforma.

---

## 🏗️ Texnologiyalar

### Backend
- **Framework:** NestJS + TypeScript
- **Database:** PostgreSQL + TypeORM
- **Authentication:** JWT + Guards
- **API Docs:** Swagger
- **Validation:** class-validator

### Frontend
- **Framework:** Next.js 14 (App Router)
- **UI:** Tailwind CSS + Headless UI
- **State:** Zustand
- **Forms:** React Hook Form + Zod
- **Animations:** Framer Motion
- **API:** Axios + React Query

---

## 📦 Yaratilgan Fayllar

### Backend (25+ fayl)
```
backend/
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   ├── auth/
│   │   ├── auth.service.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.module.ts
│   │   ├── strategies/jwt.strategy.ts
│   │   ├── guards/jwt-auth.guard.ts
│   │   └── dto/login.dto.ts, register.dto.ts
│   └── users/
│       ├── users.service.ts
│       ├── users.controller.ts
│       ├── users.module.ts
│       ├── entities/user.entity.ts
│       └── dto/create-user.dto.ts
├── package.json
├── tsconfig.json
└── .env.example
```

### Frontend (15+ fayl)
```
frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx (Landing)
│   │   ├── auth/login/page.tsx
│   │   ├── auth/register/page.tsx
│   │   └── student/page.tsx (Dashboard)
│   ├── components/
│   │   ├── layout/Header.tsx, Footer.tsx
│   │   └── icons/SocialIcons.tsx
│   ├── lib/api.ts
│   └── store/authStore.ts
├── package.json
├── tailwind.config.js
└── .env.local
```

---

## 🎯 Asosiy Xususiyatlar

### Foydalanuvchi Rollari
- **O'quvchi** - Kurslarni o'rganish, testlar, sertifikatlar
- **O'qituvchi** - Kurslar yaratish, boshqarish
- **Mentor** - O'quvchilarga yordam berish
- **Admin** - Tizimni to'liq boshqarish

### Funksiyalar
- 🔐 **Autentifikatsiya** - JWT asosida xavfsiz kirish
- 📚 **Kurslar** - Video darslar, materiallar
- 📝 **Testlar** - Interaktiv testlar va baholash
- 🏆 **Sertifikatlar** - Rasmiy sertifikatlar
- 💬 **Chat** - Real-time muloqot
- 🗣️ **Forum** - Muhokama platformasi
- 🎮 **Gamification** - Ball va badge tizimi

---

## ♿ Accessibility (WCAG 2.1 AA)

- ✅ **Screen Reader** qo'llab-quvvatlash
- ✅ **Keyboard Navigation** 
- ✅ **High Contrast** rejimi
- ✅ **Skip Links** navigatsiya uchun
- ✅ **ARIA Labels** va semantic HTML
- ✅ **Focus Management** 
- ✅ **Color Contrast** 4.5:1 nisbati

---

## 📊 Database (20+ jadval)

- Users (foydalanuvchilar)
- Courses (kurslar)
- Lessons (darslar)
- Tests & Questions (testlar)
- Enrollments (ro'yxatdan o'tishlar)
- Certificates (sertifikatlar)
- Chat & Messages (xabarlar)
- Forum (munozaralar)
- Gamification (ball, badge)

Batafsil: `DATABASE_SCHEMA.sql`

---

## 🔧 Development Commands

### Backend
```bash
npm run start:dev      # Development
npm run build          # Build
npm run start:prod     # Production
npm run test           # Tests
```

### Frontend
```bash
npm run dev            # Development
npm run build          # Build
npm run start          # Production
npm run lint           # Linting
```

---

## 📱 Mobil Ilova (Keyingi Bosqich)

Flutter yordamida cross-platform mobil ilova rejalashtirillagan.

---

## 🚀 GitHub Repository

**Repository:** [https://github.com/asadovamalika407-hash/incluziv-](https://github.com/asadovamalika407-hash/incluziv-)

Deploy qilish yo'riqnomasi: `DEPLOY_INSTRUKSIYA.txt` yoki `GITHUB_DEPLOY.md`

---

## 📞 Aloqa

- **GitHub**: [@asadovamalika407-hash](https://github.com/asadovamalika407-hash)
- **Email**: info@inclusive-edu.uz
- **Telegram**: @inclusiveedu

---

## 📄 Litsenziya

Bu loyiha ta'lim maqsadida yaratilgan.

---

**Status:** ✅ Backend + Frontend Asosiy Qism Tayyor

**Version:** 1.0.0

**Oxirgi Yangilanish:** 11 iyun, 2026

---

**Inclusive Edu** - Ta'lim hamma uchun ochiq bo'lishi kerak! 🌟
