'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  AcademicCapIcon,
  BookOpenIcon,
  TrophyIcon,
  ChatBubbleLeftRightIcon,
  ClockIcon,
  PlayIcon,
  UserGroupIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { useAuthStore } from '@/store/authStore'

export default function StudentDashboard() {
  const router = useRouter()
  const { user, isAuthenticated, isLoading } = useAuthStore()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login')
      return
    }

    if (user && user.role !== 'student') {
      router.push('/dashboard')
    }
  }, [user, isAuthenticated, isLoading, router])

  if (isLoading || !isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="spinner w-8 h-8 mx-auto mb-4"></div>
          <p className="text-gray-600">Yuklanmoqda...</p>
        </div>
      </div>
    )
  }

  const stats = [
    {
      name: 'Faol Kurslar',
      value: '3',
      icon: BookOpenIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      name: 'Tugatilgan Kurslar',
      value: '5',
      icon: CheckCircleIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      name: 'Sertifikatlar',
      value: '3',
      icon: TrophyIcon,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      name: 'O\'rganish Soatlari',
      value: '127',
      icon: ClockIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ]

  const recentCourses = [
    {
      id: 1,
      title: 'JavaScript Asoslari',
      progress: 75,
      instructor: 'Abdulloh Karimov',
      lastAccessed: '2 soat oldin',
      thumbnail: '/images/course-js.jpg'
    },
    {
      id: 2,
      title: 'Web Dizayn Kursi',
      progress: 45,
      instructor: 'Malika Usmonova',
      lastAccessed: '1 kun oldin',
      thumbnail: '/images/course-design.jpg'
    },
    {
      id: 3,
      title: 'Ingliz Tili - Boshlang\'ich',
      progress: 90,
      instructor: 'John Smith',
      lastAccessed: '3 kun oldin',
      thumbnail: '/images/course-english.jpg'
    }
  ]

  const upcomingTasks = [
    {
      id: 1,
      title: 'JavaScript - Dars 8 ni yakunlash',
      dueDate: 'Bugun, 18:00',
      course: 'JavaScript Asoslari',
      type: 'lesson'
    },
    {
      id: 2,
      title: 'Web Dizayn - Test topshirish',
      dueDate: 'Erta, 10:00',
      course: 'Web Dizayn Kursi',
      type: 'test'
    },
    {
      id: 3,
      title: 'Ingliz tili - Loyiha taqdimoti',
      dueDate: '3 kun ichida',
      course: 'Ingliz Tili - Boshlang\'ich',
      type: 'project'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl p-6 text-white">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              Xush kelibsiz, {user.firstName || user.username}! 👋
            </h1>
            <p className="text-primary-100 mb-4">
              Ta'lim sayohatingizda yangi yutuqlarga erishing! Bugun {recentCourses.length} ta faol kurs va {upcomingTasks.length} ta vazifa sizni kutmoqda.
            </p>
            <button className="btn bg-white text-primary-600 hover:bg-gray-100 border-none">
              <PlayIcon className="w-5 h-5 mr-2" />
              Oxirgi darsni davom ettirish
            </button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <div key={stat.name} className="card">
              <div className="card-body">
                <div className="flex items-center">
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Courses */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card"
          >
            <div className="card-header">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <BookOpenIcon className="w-6 h-6 mr-2 text-primary-600" />
                Oxirgi Kurslar
              </h2>
            </div>
            <div className="card-body">
              <div className="space-y-4">
                {recentCourses.map((course) => (
                  <div key={course.id} className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                      <AcademicCapIcon className="w-8 h-8 text-primary-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{course.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">O'qituvchi: {course.instructor}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex-1 mr-4">
                          <div className="progress-bar">
                            <div 
                              className="progress-fill" 
                              style={{ width: `${course.progress}%` }}
                            ></div>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">{course.progress}% tugallangan</p>
                        </div>
                        <p className="text-xs text-gray-500">{course.lastAccessed}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <button className="btn btn-outline w-full">
                  Barcha Kurslarni Ko'rish
                </button>
              </div>
            </div>
          </motion.div>

          {/* Upcoming Tasks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="card"
          >
            <div className="card-header">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <ClockIcon className="w-6 h-6 mr-2 text-primary-600" />
                Yaqinlashayotgan Vazifalar
              </h2>
            </div>
            <div className="card-body">
              <div className="space-y-4">
                {upcomingTasks.map((task) => (
                  <div key={task.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{task.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">{task.course}</p>
                        <div className="flex items-center">
                          <span className={`badge ${
                            task.type === 'lesson' ? 'badge-primary' :
                            task.type === 'test' ? 'badge-warning' :
                            'badge-success'
                          }`}>
                            {task.type === 'lesson' ? 'Dars' :
                             task.type === 'test' ? 'Test' :
                             'Loyiha'}
                          </span>
                          <span className="text-sm text-gray-500 ml-2">{task.dueDate}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <button className="btn btn-outline w-full">
                  Barcha Vazifalarni Ko'rish
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Tezkor Harakatlar</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="card card-body text-center hover:shadow-lg transition-all duration-200">
              <BookOpenIcon className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <span className="font-medium text-gray-900">Yangi Kurs Topish</span>
            </button>
            
            <button className="card card-body text-center hover:shadow-lg transition-all duration-200">
              <ChatBubbleLeftRightIcon className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <span className="font-medium text-gray-900">Mentorlar Bilan Chat</span>
            </button>
            
            <button className="card card-body text-center hover:shadow-lg transition-all duration-200">
              <UserGroupIcon className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <span className="font-medium text-gray-900">Forum</span>
            </button>
            
            <button className="card card-body text-center hover:shadow-lg transition-all duration-200">
              <TrophyIcon className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <span className="font-medium text-gray-900">Sertifikatlarim</span>
            </button>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}