# 🔒 Security Policy

## Qo'llab-quvvatlanadigan Versiyalar

| Version | Qo'llab-quvvatlash |
| ------- | ------------------ |
| 1.0.x   | ✅                 |
| < 1.0   | ❌                 |

## 🐛 Xavfsizlik Zaifligini Xabar Qilish

Agar xavfsizlik zaifligini topsangiz, **ommaviy Issue ochMANG!**

### Qanday Xabar Berish Kerak:

1. **Email orqali:**
   - security@inclusive-edu.uz
   - Mavzu: [SECURITY] Zaiflik tavsifi

2. **Quyidagilarni kiriting:**
   - Zaiflik turi
   - To'liq tavsif
   - Takrorlash qadamlari
   - Potensial ta'sir
   - Tavsiya etilgan yechim (agar bo'lsa)

3. **Javob vaqti:**
   - 24-48 soat ichida javob beramiz
   - 7 kun ichida tuzatish rejalashtiriladi
   - Critical zaifliklar uchun tezkor update

## 🛡️ Xavfsizlik Choralari

### Backend
- ✅ JWT authentication
- ✅ Password hashing (bcrypt)
- ✅ Input validation
- ✅ SQL injection prevention (TypeORM)
- ✅ XSS prevention
- ✅ CSRF protection
- ✅ Rate limiting
- ✅ Helmet.js
- ✅ CORS configured

### Frontend
- ✅ Input sanitization
- ✅ XSS prevention
- ✅ Secure cookies
- ✅ Content Security Policy
- ✅ HTTPS only

### Database
- ✅ Prepared statements
- ✅ Encrypted connections
- ✅ Principle of least privilege
- ✅ Regular backups

## 📋 Security Checklist

### Deployment
- [ ] Environment variables to'g'ri sozlangan
- [ ] HTTPS enabled
- [ ] Database credentials xavfsiz
- [ ] JWT secret kuchli va unique
- [ ] CORS to'g'ri konfiguratsiya
- [ ] Rate limiting yoqilgan
- [ ] Logging sozlangan
- [ ] Error messages production uchun generic

### Development
- [ ] .env fayllar .gitignore da
- [ ] Secrets commit qilinmagan
- [ ] Dependencies yangilangan
- [ ] Security audits o'tkazilgan

## 🔍 Security Audit

Muntazam tekshiruvlar:

```bash
# Backend
cd backend
npm audit
npm audit fix

# Frontend
cd frontend
npm audit
npm audit fix
```

## 📞 Contact

**Security Team:**
- Email: security@inclusive-edu.uz
- PGP Key: [link]

**Bug Bounty:**
Hozircha yo'q, lekin rejalashtirmoqdamiz!

## 🙏 Hall of Fame

Xavfsizlik zaifliklarini topgan va xabar bergan:
- [To'ldiriladi]

---

**Xavfsizlik birinchi o'rinda!** 🔐

Agar xavfsizlik muammosini topsangiz, iltimos darhol xabar bering. Birgalikda platformani xavfsizroq qilamiz!
