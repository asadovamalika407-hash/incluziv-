# 🚀 INCLUSIVE EDU - Installation Guide

## ✅ BACKEND TO'LIQ TAYYOR!

### Yaratilgan Fayllar: **25 ta fayl**

#### Configuration (5 files)
1. ✅ `package.json`
2. ✅ `tsconfig.json`
3. ✅ `nest-cli.json`
4. ✅ `.env.example`
5. ✅ `.gitignore`

#### Core (2 files)
6. ✅ `src/main.ts`
7. ✅ `src/app.module.ts`

#### Users Module (6 files)
8. ✅ `src/users/entities/user.entity.ts`
9. ✅ `src/users/dto/create-user.dto.ts`
10. ✅ `src/users/dto/update-user.dto.ts`
11. ✅ `src/users/users.service.ts`
12. ✅ `src/users/users.controller.ts`
13. ✅ `src/users/users.module.ts`

#### Auth Module (10 files)
14. ✅ `src/auth/dto/register.dto.ts`
15. ✅ `src/auth/dto/login.dto.ts`
16. ✅ `src/auth/auth.service.ts`
17. ✅ `src/auth/auth.controller.ts`
18. ✅ `src/auth/auth.module.ts`
19. ✅ `src/auth/strategies/jwt.strategy.ts`
20. ✅ `src/auth/guards/jwt-auth.guard.ts`
21. ✅ `src/auth/guards/roles.guard.ts`
22. ✅ `src/auth/decorators/roles.decorator.ts`

#### Documentation (3 files)
23. ✅ `backend/README.md`
24. ✅ `DATABASE_SCHEMA.sql`
25. ✅ `PROJECT_STRUCTURE.md`

---

## 📦 INSTALLATION STEPS

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

**Agar xato chiqsa:**
```powershell
# PowerShell'da ExecutionPolicy muammosi bo'lishi mumkin
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned

# Keyin qayta urinib ko'ring
npm install
```

---

### Step 2: PostgreSQL Setup

#### Option A: Download & Install PostgreSQL
1. https://www.postgresql.org/download/windows/
2. PostgreSQL 15+ ni yuklab oling
3. O'rnating (default settings)
4. Password: `postgres` (yoki eslab qoladigan boshqa)

#### Option B: Database yaratish
```bash
# psql ochish
psql -U postgres

# Database yaratish
CREATE DATABASE inclusive_edu;

# Confirm
\l

# Exit
\q
```

#### Option C: Schema import
```bash
psql -U postgres -d inclusive_edu < DATABASE_SCHEMA.sql
```

---

### Step 3: Environment Setup

```bash
# .env fayl yaratish
cp .env.example .env
```

**.env faylni tahrirlang:**
```env
NODE_ENV=development
PORT=3000

# Database
DB_TYPE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password_here
DB_DATABASE=inclusive_edu

# JWT
JWT_SECRET=change-this-to-random-secret-key
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:3001
```

---

### Step 4: Run Backend

```bash
npm run start:dev
```

**Output:**
```
🚀 Application is running on: http://localhost:3000
📚 Swagger docs: http://localhost:3000/api/docs
```

---

## 🧪 TEST API

### Open Swagger UI:
```
http://localhost:3000/api/docs
```

### Test Endpoints:

#### 1. Register User
```bash
POST http://localhost:3000/api/v1/auth/register

Body:
{
  "username": "student1",
  "email": "student1@test.uz",
  "phone": "+998901234567",
  "password": "password123",
  "firstName": "Test",
  "lastName": "Student",
  "role": "student"
}
```

#### 2. Login
```bash
POST http://localhost:3000/api/v1/auth/login

Body:
{
  "usernameOrEmailOrPhone": "student1",
  "password": "password123"
}

Response:
{
  "user": { ... },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### 3. Get Profile (Protected)
```bash
GET http://localhost:3000/api/v1/auth/me

Headers:
Authorization: Bearer YOUR_ACCESS_TOKEN
```

#### 4. Get All Users
```bash
GET http://localhost:3000/api/v1/users
```

---

## 🔑 API ENDPOINTS

### Auth Endpoints
- `POST /api/v1/auth/register` - Register
- `POST /api/v1/auth/login` - Login
- `GET /api/v1/auth/me` - Get profile (Protected)
- `POST /api/v1/auth/refresh` - Refresh token (Protected)

### Users Endpoints
- `GET /api/v1/users` - Get all users
- `GET /api/v1/users/:id` - Get user by ID
- `PATCH /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Soft delete
- `GET /api/v1/users/statistics` - Get statistics

---

## 🛠️ DEVELOPMENT

### Watch Mode
```bash
npm run start:dev
```

### Build
```bash
npm run build
```

### Production
```bash
npm run start:prod
```

### Linting
```bash
npm run lint
```

### Tests
```bash
npm run test
```

---

## ✅ VERIFICATION CHECKLIST

- [ ] Node.js v16+ o'rnatilgan
- [ ] PostgreSQL o'rnatilgan
- [ ] Database yaratilgan
- [ ] Dependencies o'rnatilgan (`npm install`)
- [ ] `.env` fayl yaratilgan
- [ ] Backend ishga tushdi (`npm run start:dev`)
- [ ] Swagger docs ochildi (`/api/docs`)
- [ ] Test API endpoints (Register, Login)

---

## 🎯 NEXT STEPS

### Frontend Development
1. Next.js setup
2. Landing page
3. Authentication UI
4. Dashboards (Student, Teacher, Mentor, Admin)

### Additional Modules
1. Courses Module
2. Tests Module
3. Certificates Module
4. Chat Module
5. Forum Module

---

## ❓ TROUBLESHOOTING

### Error: npm command not found
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

### Error: Cannot connect to database
- PostgreSQL ishga tushganini tekshiring
- `.env` fayldagi DB_PASSWORD to'g'riligini tekshiring

### Error: Port 3000 already in use
```bash
# .env faylda PORT o'zgartiring
PORT=3001
```

---

**Status:** ✅ Backend Ready
**Next:** Frontend Setup

**Version:** 1.0.0
**Last Updated:** 11 iyun, 2026
