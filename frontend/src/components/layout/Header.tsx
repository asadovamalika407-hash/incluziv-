'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bars3Icon,
  XMarkIcon,
  UserCircleIcon,
  ChevronDownIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline'
import { useAuthStore } from '@/store/authStore'

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const pathname = usePathname()
  const { user, isAuthenticated, logout } = useAuthStore()

  const navigation = [
    { name: 'Bosh Sahifa', href: '/', current: pathname === '/' },
    { name: 'Kurslar', href: '/courses', current: pathname.startsWith('/courses') },
    { name: 'Mentorlar', href: '/mentors', current: pathname.startsWith('/mentors') },
    { name: 'Forum', href: '/forum', current: pathname.startsWith('/forum') },
    { name: 'Biz Haqimizda', href: '/about', current: pathname === '/about' }
  ]

  const userNavigation = [
    { name: 'Profil', href: '/profile' },
    { name: 'Mening Kurslarim', href: '/my-courses' },
    { name: 'Sertifikatlar', href: '/certificates' },
    { name: 'Sozlamalar', href: '/settings' }
  ]

  const handleLogout = async () => {
    await logout()
    setIsUserMenuOpen(false)
  }

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false)
    setIsUserMenuOpen(false)
  }, [pathname])

  // Close menus on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false)
        setIsUserMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])

  return (
    <header className="bg-white shadow-lg sticky top-0 z-40">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Asosiy navigatsiya">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link 
              href="/" 
              className="flex items-center space-x-2 focus:ring-2 focus:ring-primary-500 rounded-md p-1"
              aria-label="Inclusive Edu - Bosh sahifaga o'tish"
            >
              <AcademicCapIcon className="w-8 h-8 text-primary-600" />
              <span className="text-xl font-bold text-gray-900">
                Inclusive Edu
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`nav-link ${item.current ? 'nav-link-active' : ''}`}
                  aria-current={item.current ? 'page' : undefined}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop User Menu */}
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6">
              {isAuthenticated && user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 text-sm bg-white rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 p-2"
                    aria-expanded={isUserMenuOpen}
                    aria-haspopup="true"
                    aria-label="Foydalanuvchi menyusi"
                  >
                    <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">
                        {user.firstName?.charAt(0) || user.username?.charAt(0)}
                      </span>
                    </div>
                    <span className="text-gray-700 font-medium">
                      {user.firstName || user.username}
                    </span>
                    <ChevronDownIcon className="w-4 h-4 text-gray-500" />
                  </button>

                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.1 }}
                        className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50"
                        role="menu"
                        aria-orientation="vertical"
                      >
                        <div className="py-1">
                          {/* Role Badge */}
                          <div className="px-4 py-2 border-b border-gray-100">
                            <span className={`badge ${
                              user.role === 'admin' ? 'badge-danger' :
                              user.role === 'teacher' ? 'badge-warning' :
                              user.role === 'mentor' ? 'badge-primary' :
                              'badge-success'
                            }`}>
                              {user.role === 'admin' ? 'Admin' :
                               user.role === 'teacher' ? 'O\'qituvchi' :
                               user.role === 'mentor' ? 'Mentor' :
                               'O\'quvchi'}
                            </span>
                          </div>

                          {userNavigation.map((item) => (
                            <Link
                              key={item.name}
                              href={item.href}
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
                              role="menuitem"
                            >
                              {item.name}
                            </Link>
                          ))}

                          {/* Dashboards based on role */}
                          {user.role === 'admin' && (
                            <Link
                              href="/admin"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              role="menuitem"
                            >
                              Admin Panel
                            </Link>
                          )}

                          {user.role === 'teacher' && (
                            <Link
                              href="/teacher"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              role="menuitem"
                            >
                              O\'qituvchi Paneli
                            </Link>
                          )}

                          {user.role === 'mentor' && (
                            <Link
                              href="/mentor"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              role="menuitem"
                            >
                              Mentor Paneli
                            </Link>
                          )}

                          <div className="border-t border-gray-100">
                            <button
                              onClick={handleLogout}
                              className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 focus:bg-red-50 focus:outline-none"
                              role="menuitem"
                            >
                              Chiqish
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link
                    href="/auth/login"
                    className="text-gray-600 hover:text-gray-900 font-medium"
                  >
                    Kirish
                  </Link>
                  <Link
                    href="/auth/register"
                    className="btn btn-primary"
                  >
                    Ro\'yxatdan O\'tish
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset"
              aria-expanded={isMobileMenuOpen}
              aria-label="Mobil menyuni ochish"
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="block h-6 w-6" />
              ) : (
                <Bars3Icon className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden"
            >
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-200">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`block nav-link ${item.current ? 'nav-link-active' : ''}`}
                    aria-current={item.current ? 'page' : undefined}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Mobile User Section */}
              <div className="pt-4 pb-3 border-t border-gray-200">
                {isAuthenticated && user ? (
                  <div className="px-2 space-y-1">
                    <div className="flex items-center px-3 py-2">
                      <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium">
                          {user.firstName?.charAt(0) || user.username?.charAt(0)}
                        </span>
                      </div>
                      <div className="ml-3">
                        <div className="text-base font-medium text-gray-800">
                          {user.firstName || user.username}
                        </div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>

                    {userNavigation.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block nav-link"
                      >
                        {item.name}
                      </Link>
                    ))}

                    <button
                      onClick={handleLogout}
                      className="block w-full text-left nav-link text-red-600 hover:text-red-800"
                    >
                      Chiqish
                    </button>
                  </div>
                ) : (
                  <div className="px-2 space-y-1">
                    <Link
                      href="/auth/login"
                      className="block nav-link"
                    >
                      Kirish
                    </Link>
                    <Link
                      href="/auth/register"
                      className="block nav-link"
                    >
                      Ro\'yxatdan O\'tish
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}