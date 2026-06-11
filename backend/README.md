# 🚀 Inclusive Edu - Backend API

NestJS-based REST API for Inclusive Education Platform

---

## 📋 Yaratilgan Strukturalar

### ✅ Configuration Files
- `package.json` - Dependencies
- `tsconfig.json` - TypeScript config
- `nest-cli.json` - NestJS config
- `.env.example` - Environment variables
- `.gitignore` - Git ignore

### ✅ Core Files
- `src/main.ts` - Application entry point
- `src/app.module.ts` - Root module

### ✅ Users Module (COMPLETED)
- `src/users/entities/user.entity.ts` - User entity
- `src/users/dto/create-user.dto.ts` - Create DTO
- `src/users/dto/update-user.dto.ts` - Update DTO
- `src/users/users.service.ts` - User service
- `src/users/users.controller.ts` - User controller
- `src/users/users.module.ts` - User module

### ✅ Auth Module (COMPLETED)
- `src/auth/dto/register.dto.ts` - Register DTO
- `src/auth/dto/login.dto.ts` - Login DTO
- `src/auth/auth.service.ts` - Auth service
- `src/auth/auth.controller.ts` - Auth controller
- `src/auth/auth.module.ts` - Auth module
- `src/auth/strategies/jwt.strategy.ts` - JWT strategy
- `src/auth/guards/jwt-auth.guard.ts` - JWT guard
- `src/auth/guards/roles.guard.ts` - Roles guard
- `src/auth/decorators/roles.decorator.ts` - Roles decorator

---

## 🛠️ Keyingi Qadamlar

### 1. Install Dependencies
```bash
cd backend
npm install
```

**Eslatma:** Sizning sistemangizda npm ExecutionPolicy muammosi bor. Agar xato chiqsa:
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

### 2. PostgreSQL Setup
```bash
# PostgreSQL o'rnatish
# Windows: https://www.postgresql.org/download/windows/

# Database yaratish
createdb inclusive_edu

# Yoki psql orqali:
psql -U postgres
CREATE DATABASE inclusive_edu;
\q
```

### 3. Environment Configuration
```bash
cp .env.example .env

# .env faylni tahrirlang:
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=inclusive_edu
```

### 4. Run Development Server
```bash
npm run start:dev
```

Server: `http://localhost:3000`
API Docs: `http://localhost:3000/api/docs`

---

## 📂 Keyingi Yaratish Kerak Bo'lgan Fayllar

### Users Module (To'liq)
- [ ] `src/users/users.service.ts`
- [ ] `src/users/users.controller.ts`
- [ ] `src/users/users.module.ts`
- [ ] `src/users/dto/update-user.dto.ts`

### Auth Module
- [ ] `src/auth/auth.service.ts`
- [ ] `src/auth/auth.controller.ts`
- [ ] `src/auth/auth.module.ts`
- [ ] `src/auth/dto/login.dto.ts`
- [ ] `src/auth/dto/register.dto.ts`
- [ ] `src/auth/strategies/jwt.strategy.ts`
- [ ] `src/auth/guards/jwt-auth.guard.ts`
- [ ] `src/auth/guards/roles.guard.ts`

### Courses Module
- [ ] Courses CRUD
- [ ] Lessons management
- [ ] Enrollments

---

## 📊 API Endpoints (Rejalashtir)

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/refresh` - Refresh token
- `POST /api/v1/auth/forgot-password` - Forgot password
- `POST /api/v1/auth/reset-password` - Reset password

### Users
- `GET /api/v1/users` - Get all users (admin)
- `GET /api/v1/users/:id` - Get user by ID
- `PATCH /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Delete user

### Courses
- `GET /api/v1/courses` - Get all courses
- `GET /api/v1/courses/:id` - Get course by ID
- `POST /api/v1/courses` - Create course (teacher)
- `PATCH /api/v1/courses/:id` - Update course
- `DELETE /api/v1/courses/:id` - Delete course
- `POST /api/v1/courses/:id/enroll` - Enroll in course

---

## 🔐 Authentication Flow

1. User registers → `POST /auth/register`
2. OTP sent to email/phone
3. User verifies OTP
4. User logs in → `POST /auth/login`
5. Server returns JWT token
6. Client stores token
7. Client sends token in Authorization header

---

## 🗄️ Database Schema

```sql
Users Table:
- id (UUID)
- username (unique)
- email (unique)
- phone (unique)
- password_hash
- first_name, last_name
- role (student/teacher/mentor/admin)
- status (pending/active/suspended)
- disability_type
- accessibility_needs (JSON)
- created_at, updated_at
```

---

## ✅ Status

- [x] Project structure
- [x] Configuration files
- [x] User entity
- [x] DTOs
- [ ] Services
- [ ] Controllers
- [ ] Auth module
- [ ] Database migration

---

**Next:** Install dependencies va Users service yaratish
