# 📂 Inclusive Edu - Project Structure

## To'liq Loyiha Strukturasi

```
inclusive-edu/
│
├── 📁 backend/                          # NestJS Backend API
│   ├── 📁 src/
│   │   ├── 📁 auth/                    # Authentication moduli
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.module.ts
│   │   │   ├── dto/
│   │   │   │   ├── login.dto.ts
│   │   │   │   ├── register.dto.ts
│   │   │   │   └── reset-password.dto.ts
│   │   │   ├── guards/
│   │   │   │   ├── jwt-auth.guard.ts
│   │   │   │   └── roles.guard.ts
│   │   │   └── strategies/
│   │   │       └── jwt.strategy.ts
│   │   │
│   │   ├── 📁 users/                   # Foydalanuvchilar moduli
│   │   │   ├── users.controller.ts
│   │   │   ├── users.service.ts
│   │   │   ├── users.module.ts
│   │   │   ├── entities/
│   │   │   │   └── user.entity.ts
│   │   │   └── dto/
│   │   │       ├── create-user.dto.ts
│   │   │       └── update-user.dto.ts
│   │   │
│   │   ├── 📁 courses/                 # Kurslar moduli
│   │   │   ├── courses.controller.ts
│   │   │   ├── courses.service.ts
│   │   │   ├── courses.module.ts
│   │   │   ├── entities/
│   │   │   │   ├── course.entity.ts
│   │   │   │   ├── lesson.entity.ts
│   │   │   │   └── enrollment.entity.ts
│   │   │   └── dto/
│   │   │       ├── create-course.dto.ts
│   │   │       └── update-course.dto.ts
│   │   │
│   │   ├── 📁 tests/                   # Test tizimi
│   │   │   ├── tests.controller.ts
│   │   │   ├── tests.service.ts
│   │   │   ├── tests.module.ts
│   │   │   ├── entities/
│   │   │   │   ├── test.entity.ts
│   │   │   │   ├── question.entity.ts
│   │   │   │   └── answer.entity.ts
│   │   │   └── dto/
│   │   │       └── submit-test.dto.ts
│   │   │
│   │   ├── 📁 certificates/            # Sertifikat tizimi
│   │   │   ├── certificates.controller.ts
│   │   │   ├── certificates.service.ts
│   │   │   ├── certificates.module.ts
│   │   │   └── entities/
│   │   │       └── certificate.entity.ts
│   │   │
│   │   ├── 📁 chat/                    # Chat va mentorlik
│   │   │   ├── chat.gateway.ts
│   │   │   ├── chat.service.ts
│   │   │   ├── chat.module.ts
│   │   │   └── entities/
│   │   │       └── message.entity.ts
│   │   │
│   │   ├── 📁 forum/                   # Forum moduli
│   │   │   ├── forum.controller.ts
│   │   │   ├── forum.service.ts
│   │   │   ├── forum.module.ts
│   │   │   └── entities/
│   │   │       ├── topic.entity.ts
│   │   │       └── post.entity.ts
│   │   │
│   │   ├── 📁 gamification/           # Gamifikatsiya
│   │   │   ├── gamification.service.ts
│   │   │   ├── gamification.module.ts
│   │   │   └── entities/
│   │   │       ├── badge.entity.ts
│   │   │       └── achievement.entity.ts
│   │   │
│   │   ├── 📁 statistics/             # Statistika
│   │   │   ├── statistics.controller.ts
│   │   │   ├── statistics.service.ts
│   │   │   └── statistics.module.ts
│   │   │
│   │   ├── 📁 notifications/          # Bildirishnomalar
│   │   │   ├── notifications.service.ts
│   │   │   ├── notifications.module.ts
│   │   │   └── gateways/
│   │   │       ├── telegram.gateway.ts
│   │   │       ├── sms.gateway.ts
│   │   │       └── email.gateway.ts
│   │   │
│   │   ├── 📁 common/                 # Umumiy utilities
│   │   │   ├── decorators/
│   │   │   ├── filters/
│   │   │   ├── interceptors/
│   │   │   ├── pipes/
│   │   │   └── utils/
│   │   │
│   │   ├── app.module.ts
│   │   └── main.ts
│   │
│   ├── 📁 prisma/                     # Database schema
│   │   ├── schema.prisma
│   │   └── migrations/
│   │
│   ├── 📁 test/                       # E2E tests
│   ├── .env.example
│   ├── .gitignore
│   ├── nest-cli.json
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
│
├── 📁 frontend/                        # Next.js Frontend
│   ├── 📁 src/
│   │   ├── 📁 app/                    # App Router
│   │   │   ├── (auth)/
│   │   │   │   ├── login/
│   │   │   │   └── register/
│   │   │   ├── (dashboard)/
│   │   │   │   ├── student/
│   │   │   │   ├── teacher/
│   │   │   │   ├── mentor/
│   │   │   │   └── admin/
│   │   │   ├── courses/
│   │   │   ├── tests/
│   │   │   ├── forum/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── 📁 components/             # React components
│   │   │   ├── ui/                    # shadcn/ui components
│   │   │   ├── layout/
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Footer.tsx
│   │   │   │   └── Sidebar.tsx
│   │   │   ├── courses/
│   │   │   │   ├── CourseCard.tsx
│   │   │   │   ├── LessonPlayer.tsx
│   │   │   │   └── CourseList.tsx
│   │   │   ├── accessibility/
│   │   │   │   ├── ScreenReaderText.tsx
│   │   │   │   ├── KeyboardNav.tsx
│   │   │   │   └── HighContrast.tsx
│   │   │   └── shared/
│   │   │
│   │   ├── 📁 lib/                    # Utilities
│   │   │   ├── api.ts
│   │   │   ├── auth.ts
│   │   │   └── utils.ts
│   │   │
│   │   ├── 📁 hooks/                  # Custom hooks
│   │   │   ├── useAuth.ts
│   │   │   ├── useCourses.ts
│   │   │   └── useAccessibility.ts
│   │   │
│   │   ├── 📁 store/                  # State management
│   │   │   ├── authStore.ts
│   │   │   └── courseStore.ts
│   │   │
│   │   └── 📁 styles/
│   │       └── globals.css
│   │
│   ├── 📁 public/
│   │   ├── images/
│   │   ├── videos/
│   │   └── icons/
│   │
│   ├── .env.local
│   ├── .gitignore
│   ├── next.config.js
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── README.md
│
├── 📁 mobile/                          # Flutter Mobile App
│   ├── 📁 lib/
│   │   ├── 📁 screens/
│   │   │   ├── auth/
│   │   │   ├── home/
│   │   │   ├── courses/
│   │   │   ├── profile/
│   │   │   └── settings/
│   │   │
│   │   ├── 📁 widgets/
│   │   │   ├── course_card.dart
│   │   │   ├── lesson_player.dart
│   │   │   └── custom_button.dart
│   │   │
│   │   ├── 📁 services/
│   │   │   ├── api_service.dart
│   │   │   ├── auth_service.dart
│   │   │   └── storage_service.dart
│   │   │
│   │   ├── 📁 models/
│   │   │   ├── user.dart
│   │   │   ├── course.dart
│   │   │   └── lesson.dart
│   │   │
│   │   ├── 📁 providers/
│   │   │   └── auth_provider.dart
│   │   │
│   │   └── main.dart
│   │
│   ├── 📁 android/
│   ├── 📁 ios/
│   ├── pubspec.yaml
│   └── README.md
│
├── 📁 docs/                            # Documentation
│   ├── API.md                          # API dokumentatsiyasi
│   ├── DATABASE.md                     # Database schema
│   ├── DEPLOYMENT.md                   # Deploy guide
│   ├── USER_MANUAL.md                  # Foydalanuvchi qo'llanmasi
│   └── TESTING.md                      # Test strategiya
│
├── 📁 scripts/                         # Deployment scripts
│   ├── deploy.sh
│   ├── backup.sh
│   └── seed.sh
│
├── .gitignore
├── docker-compose.yml                  # Docker setup
├── README.md
└── LICENSE

```

---

## 📊 Database Schema Overview

```
Users (Talaba, O'qituvchi, Mentor, Admin)
  ├── id, username, email, phone, password
  ├── role, status, disability_type
  └── created_at, updated_at

Courses
  ├── id, title, description, teacher_id
  ├── category, level, duration
  ├── price, thumbnail, status
  └── created_at, updated_at

Lessons
  ├── id, course_id, title, content
  ├── video_url, duration, order
  └── subtitles (JSON)

Enrollments
  ├── id, user_id, course_id
  ├── progress, status, enrolled_at
  └── completed_at

Tests
  ├── id, course_id, title, duration
  └── passing_score

Questions
  ├── id, test_id, question_text
  ├── type (single/multiple/open)
  └── options (JSON)

Certificates
  ├── id, user_id, course_id
  ├── certificate_number, qr_code
  └── issued_at

Messages (Chat)
  ├── id, sender_id, receiver_id
  ├── message, type, read_status
  └── created_at

Forum Topics & Posts
Badges & Achievements
Statistics & Analytics
```

---

## 🚀 Technology Stack

### Backend
- NestJS 10
- PostgreSQL 15
- TypeORM / Prisma
- JWT + Passport
- Socket.io (real-time)
- Redis (cache)
- Swagger (API docs)

### Frontend
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Zustand / Redux
- React Query
- Video.js

### Mobile
- Flutter 3.x
- Riverpod
- Dio (HTTP)
- Hive (local storage)

### DevOps
- Docker
- GitHub Actions
- AWS / DigitalOcean
- Nginx
- SSL/TLS

---

**Status:** ✅ Structure Created
**Next Step:** Backend Development
