'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import {
  EyeIcon,
  EyeSlashIcon,
  AcademicCapIcon,
  UserCircleIcon,
  LockClosedIcon,
  EnvelopeIcon,
  PhoneIcon,
  UserIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'
import { useAuthStore } from '@/store/authStore'

const registerSchema = z.object({
  firstName: z
    .string()
    .min(2, 'Ism kamida 2 ta belgidan iborat bo\'lishi kerak')
    .max(50, 'Ism 50 ta belgidan ko\'p bo\'lmasligi kerak'),
  
  lastName: z
    .string()
    .min(2, 'Familiya kamida 2 ta belgidan iborat bo\'lishi kerak')
    .max(50, 'Familiya 50 ta belgidan ko\'p bo\'lmasligi kerak'),
  
  username: z
    .string()
    .min(3, 'Foydalanuvchi nomi kamida 3 ta belgidan iborat bo\'lishi kerak')
    .max(30, 'Foydalanuvchi nomi 30 ta belgidan ko\'p bo\'lmasligi kerak')
    .regex(/^[a-zA-Z0-9_]+$/, 'Foydalanuvchi nomida faqat harflar, raqamlar va _ bo\'lishi mumkin'),
  
  email: z
    .string()
    .email('To\'g\'ri email manzilini kiriting')
    .min(1, 'Email kiritilishi shart'),
  
  phone: z
    .string()
    .regex(/^\+998[0-9]{9}$/, 'Telefon raqami +998XXXXXXXXX formatida bo\'lishi kerak'),
  
  password: z
    .string()
    .min(8, 'Parol kamida 8 ta belgidan iborat bo\'lishi kerak')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Parolda katta harf, kichik harf va raqam bo\'lishi kerak'),
  
  confirmPassword: z.string().min(1, 'Parolni tasdiqlash shart'),
  
  role: z.enum(['student', 'teacher', 'mentor'], {
    required_error: 'Rolni tanlash shart'
  }),
  
  disabilityType: z.string().optional(),
  
  agreesToTerms: z.boolean().refine(val => val === true, {
    message: 'Foydalanish shartlariga rozilik berilishi shart'
  })
}).refine((data) => data.password === data.confirmPassword, {
  message: "Parollar mos kelmayapti",
  path: ["confirmPassword"],
})

type RegisterFormData = z.infer<typeof registerSchema>

const roleOptions = [
  {
    value: 'student',
    label: 'O\'quvchi',
    description: 'Kurslarni o\'rganish va sertifikat olish uchun'
  },
  {
    value: 'teacher',
    label: 'O\'qituvchi', 
    description: 'Kurslar yaratish va o\'qitish uchun'
  },
  {
    value: 'mentor',
    label: 'Mentor',
    description: 'O\'quvchilarga yordam berish va yo\'nalish ko\'rsatish uchun'
  }
]

const disabilityTypes = [
  'Ko\'rish qobiliyati cheklanishi',
  'Eshitish qobiliyati cheklanishi', 
  'Harakat qobiliyati cheklanishi',
  'Kognitiv cheklanishlar',
  'Nutq cheklanishi',
  'Boshqa',
  'Ma\'lumot bermokchi emasman'
]

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [step, setStep] = useState(1) // Multi-step form
  const router = useRouter()
  const { register: registerUser, isLoading, error, isAuthenticated, clearError } = useAuthStore()

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setFocus
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: 'student',
      agreesToTerms: false
    }
  })

  const watchedRole = watch('role')

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, router])

  // Clear errors on mount
  useEffect(() => {
    clearError()
  }, [clearError])

  const onSubmit = async (data: RegisterFormData) => {
    try {
      const { confirmPassword, agreesToTerms, ...registerData } = data
      
      await registerUser({
        ...registerData,
        accessibilityNeeds: data.disabilityType ? {
          disabilityType: data.disabilityType,
          needsAssistance: true
        } : undefined
      })
      
      toast.success('Muvaffaqiyatli ro\'yxatdan o\'tdingiz!')
      router.push('/dashboard')
    } catch (error: any) {
      toast.error(error.message || 'Ro\'yxatdan o\'tishda xatolik yuz berdi')
    }
  }

  const nextStep = () => {
    setStep(step + 1)
  }

  const prevStep = () => {
    setStep(step - 1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 flex flex-col justify-center py-12">
      <div className="sm:mx-auto sm:w-full sm:max-w-2xl">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <Link
            href="/"
            className="flex items-center space-x-2 focus:ring-2 focus:ring-primary-500 rounded-md p-2"
          >
            <AcademicCapIcon className="w-10 h-10 text-primary-600" />
            <span className="text-2xl font-bold text-gray-900">Inclusive Edu</span>
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center mt-6"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Ro'yxatdan O'tish
          </h1>
          <p className="text-gray-600">
            Bepul hisoб ochib, ta'lim sayohatingizni boshlang
          </p>
        </motion.div>

        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 mx-4 sm:mx-0"
        >
          <div className="flex items-center justify-center space-x-4">
            <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-primary-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                step >= 1 ? 'border-primary-600 bg-primary-600 text-white' : 'border-gray-300'
              }`}>
                {step > 1 ? <CheckCircleIcon className="w-5 h-5" /> : '1'}
              </div>
              <span className="text-sm font-medium">Shaxsiy Ma'lumotlar</span>
            </div>
            <div className={`w-16 h-0.5 ${step >= 2 ? 'bg-primary-600' : 'bg-gray-300'}`}></div>
            <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-primary-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                step >= 2 ? 'border-primary-600 bg-primary-600 text-white' : 'border-gray-300'
              }`}>
                2
              </div>
              <span className="text-sm font-medium">Hisoв Ma'lumotlari</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="card mx-4 sm:mx-0"
        >
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {step === 1 && (
                <>
                  {/* Personal Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* First Name */}
                    <div>
                      <label htmlFor="firstName" className="form-label required">
                        Ism
                      </label>
                      <input
                        {...register('firstName')}
                        id="firstName"
                        type="text"
                        autoComplete="given-name"
                        placeholder="Ismingizni kiriting"
                        className={`form-input ${
                          errors.firstName ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                        }`}
                      />
                      {errors.firstName && (
                        <p className="form-error">{errors.firstName.message}</p>
                      )}
                    </div>

                    {/* Last Name */}
                    <div>
                      <label htmlFor="lastName" className="form-label required">
                        Familiya
                      </label>
                      <input
                        {...register('lastName')}
                        id="lastName"
                        type="text"
                        autoComplete="family-name"
                        placeholder="Familiyangizni kiriting"
                        className={`form-input ${
                          errors.lastName ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                        }`}
                      />
                      {errors.lastName && (
                        <p className="form-error">{errors.lastName.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Role Selection */}
                  <div>
                    <label className="form-label required">
                      Sizning rolingiz
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {roleOptions.map((option) => (
                        <div key={option.value}>
                          <input
                            {...register('role')}
                            type="radio"
                            id={option.value}
                            value={option.value}
                            className="sr-only"
                          />
                          <label
                            htmlFor={option.value}
                            className={`block p-4 border-2 rounded-lg cursor-pointer transition-all ${
                              watchedRole === option.value
                                ? 'border-primary-500 bg-primary-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <div className="font-medium text-gray-900">{option.label}</div>
                            <div className="text-sm text-gray-500 mt-1">{option.description}</div>
                          </label>
                        </div>
                      ))}
                    </div>
                    {errors.role && (
                      <p className="form-error">{errors.role.message}</p>
                    )}
                  </div>

                  {/* Disability Type */}
                  <div>
                    <label htmlFor="disabilityType" className="form-label">
                      Maxsus ehtiyojlar (ixtiyoriy)
                    </label>
                    <select
                      {...register('disabilityType')}
                      id="disabilityType"
                      className="form-input"
                    >
                      <option value="">Tanlang (ixtiyoriy)</option>
                      {disabilityTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <p className="form-help">
                      Bu ma'lumot sizga mos xizmatlar taqdim etish uchun ishlatiladi
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={nextStep}
                      className="btn btn-primary"
                    >
                      Keyingi →
                    </button>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  {/* Account Information */}
                  <div className="space-y-4">
                    {/* Username */}
                    <div>
                      <label htmlFor="username" className="form-label required">
                        Foydalanuvchi nomi
                      </label>
                      <div className="relative">
                        <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          {...register('username')}
                          id="username"
                          type="text"
                          autoComplete="username"
                          placeholder="Foydalanuvchi nomini kiriting"
                          className={`form-input pl-10 ${
                            errors.username ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                          }`}
                        />
                      </div>
                      {errors.username && (
                        <p className="form-error">{errors.username.message}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="form-label required">
                        Email manzil
                      </label>
                      <div className="relative">
                        <EnvelopeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          {...register('email')}
                          id="email"
                          type="email"
                          autoComplete="email"
                          placeholder="Email manzilingizni kiriting"
                          className={`form-input pl-10 ${
                            errors.email ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="form-error">{errors.email.message}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="form-label required">
                        Telefon raqam
                      </label>
                      <div className="relative">
                        <PhoneIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          {...register('phone')}
                          id="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+998901234567"
                          className={`form-input pl-10 ${
                            errors.phone ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="form-error">{errors.phone.message}</p>
                      )}
                    </div>

                    {/* Password */}
                    <div>
                      <label htmlFor="password" className="form-label required">
                        Parol
                      </label>
                      <div className="relative">
                        <LockClosedIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          {...register('password')}
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          placeholder="Parolni kiriting"
                          className={`form-input pl-10 pr-10 ${
                            errors.password ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                          aria-label={showPassword ? 'Parolni yashirish' : 'Parolni ko\'rsatish'}
                        >
                          {showPassword ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="form-error">{errors.password.message}</p>
                      )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label htmlFor="confirmPassword" className="form-label required">
                        Parolni tasdiqlash
                      </label>
                      <div className="relative">
                        <LockClosedIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          {...register('confirmPassword')}
                          id="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          placeholder="Parolni qayta kiriting"
                          className={`form-input pl-10 pr-10 ${
                            errors.confirmPassword ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                          aria-label={showConfirmPassword ? 'Parolni yashirish' : 'Parolni ko\'rsatish'}
                        >
                          {showConfirmPassword ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="form-error">{errors.confirmPassword.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Terms Agreement */}
                  <div>
                    <div className="flex items-start">
                      <input
                        {...register('agreesToTerms')}
                        id="agreesToTerms"
                        type="checkbox"
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded mt-1"
                      />
                      <label htmlFor="agreesToTerms" className="ml-2 text-sm text-gray-600">
                        Men{' '}
                        <Link href="/terms" className="text-primary-600 hover:text-primary-500">
                          Foydalanish Shartlari
                        </Link>{' '}
                        va{' '}
                        <Link href="/privacy" className="text-primary-600 hover:text-primary-500">
                          Maxfiylik Siyosati
                        </Link>
                        ni o'qib chiqdim va roziman
                      </label>
                    </div>
                    {errors.agreesToTerms && (
                      <p className="form-error">{errors.agreesToTerms.message}</p>
                    )}
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className="alert alert-danger" role="alert">
                      {error}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="btn btn-outline"
                    >
                      ← Oldingi
                    </button>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="spinner w-5 h-5 mr-2"></div>
                          Ro'yxatdan o'tmoqda...
                        </div>
                      ) : (
                        'Ro\'yxatdan O\'tish'
                      )}
                    </button>
                  </div>
                </>
              )}
            </form>

            {/* Login Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Allaqachon hisobingiz bormi?{' '}
                <Link
                  href="/auth/login"
                  className="font-medium text-primary-600 hover:text-primary-500 focus:ring-2 focus:ring-primary-500 rounded"
                >
                  Kirish
                </Link>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Back to Home */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-6"
        >
          <Link
            href="/"
            className="text-sm text-gray-600 hover:text-gray-900 focus:ring-2 focus:ring-primary-500 rounded"
          >
            ← Bosh sahifaga qaytish
          </Link>
        </motion.div>
      </div>
    </div>
  )
}