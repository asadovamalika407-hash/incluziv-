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
  LockClosedIcon
} from '@heroicons/react/24/outline'
import { useAuthStore } from '@/store/authStore'

const loginSchema = z.object({
  usernameOrEmailOrPhone: z
    .string()
    .min(1, 'Login ma\'lumoti kiritilishi shart')
    .refine(
      (value) => {
        // Check if it's email, phone, or username
        return (
          value.includes('@') || // email
          value.startsWith('+998') || // phone
          value.length >= 3 // username
        )
      },
      'Email, telefon raqami yoki foydalanuvchi nomini kiriting'
    ),
  password: z.string().min(1, 'Parol kiritilishi shart'),
})

type LoginFormData = z.infer<typeof loginSchema>

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()
  const { login, isLoading, error, isAuthenticated, clearError } = useAuthStore()

  const {
    register,
    handleSubmit,
    formState: { errors },
    setFocus
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      usernameOrEmailOrPhone: '',
      password: ''
    }
  })

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, router])

  // Focus first input on mount
  useEffect(() => {
    setFocus('usernameOrEmailOrPhone')
  }, [setFocus])

  // Clear errors on mount
  useEffect(() => {
    clearError()
  }, [clearError])

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data)
      toast.success('Muvaffaqiyatli kirdingiz!')
      router.push('/dashboard')
    } catch (error: any) {
      toast.error(error.message || 'Kirishda xatolik yuz berdi')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 flex flex-col justify-center">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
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
            Xush Kelibsiz!
          </h1>
          <p className="text-gray-600">
            Hisobingizga kirish uchun ma\'lumotlaringizni kiriting
          </p>
        </motion.div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card mx-4 sm:mx-0"
        >
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Username/Email/Phone Field */}
              <div>
                <label htmlFor="usernameOrEmailOrPhone" className="form-label required">
                  Email, Telefon yoki Foydalanuvchi nomi
                </label>
                <div className="relative">
                  <UserCircleIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    {...register('usernameOrEmailOrPhone')}
                    id="usernameOrEmailOrPhone"
                    type="text"
                    autoComplete="username"
                    placeholder="Email, telefon yoki foydalanuvchi nomi"
                    className={`form-input pl-10 ${
                      errors.usernameOrEmailOrPhone ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                    }`}
                    aria-describedby="login-error"
                  />
                </div>
                {errors.usernameOrEmailOrPhone && (
                  <p className="form-error" id="login-error">
                    {errors.usernameOrEmailOrPhone.message}
                  </p>
                )}
                <p className="form-help">
                  Email: user@example.com, Telefon: +998901234567, Username: johndoe
                </p>
              </div>

              {/* Password Field */}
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
                    autoComplete="current-password"
                    placeholder="Parolingizni kiriting"
                    className={`form-input pl-10 pr-10 ${
                      errors.password ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                    }`}
                    aria-describedby="password-error"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
                    aria-label={showPassword ? 'Parolni yashirish' : 'Parolni ko\'rsatish'}
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="w-5 h-5" />
                    ) : (
                      <EyeIcon className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="form-error" id="password-error">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Error Message */}
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              {/* Remember & Forgot Password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 text-sm text-gray-600">
                    Eslab qolish
                  </label>
                </div>

                <Link
                  href="/auth/forgot-password"
                  className="text-sm text-primary-600 hover:text-primary-500 focus:ring-2 focus:ring-primary-500 rounded"
                >
                  Parolni unutdingizmi?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="btn btn-primary btn-lg w-full disabled:opacity-50 disabled:cursor-not-allowed"
                aria-describedby="login-loading"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="spinner w-5 h-5 mr-2"></div>
                    Kiramoqda...
                  </div>
                ) : (
                  'Kirish'
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">yoki</span>
                </div>
              </div>
            </div>

            {/* Register Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Hisobingiz yo\'qmi?{' '}
                <Link
                  href="/auth/register"
                  className="font-medium text-primary-600 hover:text-primary-500 focus:ring-2 focus:ring-primary-500 rounded"
                >
                  Ro\'yxatdan o\'tish
                </Link>
              </p>
            </div>

            {/* Demo Accounts */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500 mb-2 font-medium">Demo hisoblar:</p>
              <div className="text-xs text-gray-500 space-y-1">
                <div>Admin: admin / password123</div>
                <div>O\'qituvchi: teacher1 / password123</div>
                <div>O\'quvchi: student1 / password123</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Back to Home */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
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