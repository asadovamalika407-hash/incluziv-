'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  AcademicCapIcon, 
  UserGroupIcon, 
  ChatBubbleLeftRightIcon,
  TrophyIcon,
  PlayIcon,
  CheckCircleIcon,
  StarIcon,
  ArrowRightIcon,
  EyeIcon,
  EyeSlashIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon
} from '@heroicons/react/24/outline'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function HomePage() {
  const [isHighContrast, setIsHighContrast] = useState(false)
  const [isSoundEnabled, setIsSoundEnabled] = useState(true)

  useEffect(() => {
    // Load saved accessibility preferences
    const highContrast = localStorage.getItem('high-contrast') === 'true'
    const soundEnabled = localStorage.getItem('sound-enabled') !== 'false'
    
    setIsHighContrast(highContrast)
    setIsSoundEnabled(soundEnabled)
  }, [])

  const toggleHighContrast = () => {
    const newValue = !isHighContrast
    setIsHighContrast(newValue)
    document.body.classList.toggle('high-contrast', newValue)
    localStorage.setItem('high-contrast', newValue.toString())
  }

  const toggleSound = () => {
    const newValue = !isSoundEnabled
    setIsSoundEnabled(newValue)
    localStorage.setItem('sound-enabled', newValue.toString())
  }

  const features = [
    {
      icon: AcademicCapIcon,
      title: 'Sifatli Ta\'lim',
      description: 'Professional o\'qituvchilar tomonidan maxsus ishlab chiqilgan kurslar va darsliklar'
    },
    {
      icon: UserGroupIcon,
      title: 'Mentorlik Dasturi',
      description: 'Shaxsiy mentorlar bilan ishlash va individual yo\'nalish olish imkoniyati'
    },
    {
      icon: ChatBubbleLeftRightIcon,
      title: 'Jonli Muloqot',
      description: 'Boshqa o\'quvchilar va o\'qituvchilar bilan real vaqtda muloqot qilish'
    },
    {
      icon: TrophyIcon,
      title: 'Sertifikatlar',
      description: 'Kurslarni muvaffaqiyatli tugatgandan so\'ng rasmiy sertifikat olish'
    }
  ]

  const stats = [
    { number: '500+', label: 'Faol O\'quvchilar' },
    { number: '50+', label: 'Professional Mentorlar' },
    { number: '100+', label: 'Sifatli Kurslar' },
    { number: '95%', label: 'Muvaffaqiyat Ko\'rsatkichi' }
  ]

  const testimonials = [
    {
      name: 'Dilshoda Karimova',
      role: 'IT kursi bitiruvchisi',
      content: 'Bu platforma hayotimni o\'zgartirdi. Endi men dasturchi sifatida ishlayapman.',
      rating: 5,
      avatar: '/avatars/student1.jpg'
    },
    {
      name: 'Bobur Rahmonov',
      role: 'Grafik dizayn kursi',
      content: 'Mentorlar juda yaxshi yordam berishdi. Endi o\'z biznesim bor.',
      rating: 5,
      avatar: '/avatars/student2.jpg'
    },
    {
      name: 'Mehriban Usmonova',
      role: 'Til kursi bitiruvchisi',
      content: 'Ingliz tilini o\'rganish juda qiyin edi, lekin bu yerda hamma narsa tushunarli.',
      rating: 5,
      avatar: '/avatars/student3.jpg'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Accessibility Controls */}
      <div className="fixed top-4 right-4 z-50 flex flex-col space-y-2">
        <button
          onClick={toggleHighContrast}
          className="btn btn-secondary btn-sm"
          aria-label={isHighContrast ? 'Oddiy rejimga o\'tish' : 'Yuqori kontrast rejimiga o\'tish'}
        >
          {isHighContrast ? <EyeSlashIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
        </button>
        
        <button
          onClick={toggleSound}
          className="btn btn-secondary btn-sm"
          aria-label={isSoundEnabled ? 'Ovozni o\'chirish' : 'Ovozni yoqish'}
        >
          {isSoundEnabled ? <SpeakerWaveIcon className="w-4 h-4" /> : <SpeakerXMarkIcon className="w-4 h-4" />}
        </button>
      </div>

      <Header />

      <main id="main-content">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-20">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <motion.h1 
                className="text-4xl md:text-6xl font-bold mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                Maxsus Ta\'limga Muhtoj Yoshlar Uchun
                <span className="block text-primary-200">Professional Ta\'lim Platformasi</span>
              </motion.h1>
              
              <motion.p 
                className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                15-25 yosh oralig\'idagi maxsus ta\'limga muhtoj yoshlar uchun 
                maxsus ishlab chiqilgan onlayn ta\'lim platformasi
              </motion.p>

              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Link 
                  href="/auth/register" 
                  className="btn btn-lg bg-white text-primary-600 hover:bg-gray-100 focus:ring-white"
                >
                  Bepul Ro\'yxatdan O\'tish
                  <ArrowRightIcon className="ml-2 w-5 h-5" />
                </Link>
                
                <Link 
                  href="/courses" 
                  className="btn btn-lg border-2 border-white text-white hover:bg-white hover:text-primary-600"
                >
                  <PlayIcon className="mr-2 w-5 h-5" />
                  Kurslarni Ko\'rish
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Nima Uchun Bizni Tanlaysiz?
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Maxsus ta\'limga muhtoj yoshlar uchun mo\'ljallangan zamonaviy ta\'lim yondashuvi
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="card text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="card-body">
                    <feature.icon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-primary-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Bizning Yutuqlarimiz
              </h2>
              <p className="text-xl text-primary-100">
                Raqamlar orqali muvaffaqiyatimiz
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="text-4xl md:text-6xl font-bold mb-2">
                    {stat.number}
                  </div>
                  <div className="text-lg text-primary-100">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                O\'quvchilarimizning Fikrlari
              </h2>
              <p className="text-xl text-gray-600">
                Bizning platformamiz orqali muvaffaqiyat qozongan o\'quvchilar
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  className="card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="card-body">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <StarIcon key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    
                    <p className="text-gray-600 mb-4 italic">
                      "{testimonial.content}"
                    </p>
                    
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                        <span className="text-primary-600 font-semibold">
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          {testimonial.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {testimonial.role}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ta\'lim Sayohatingizni Bugun Boshlang!
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Bepul ro\'yxatdan o\'ting va o\'zingizga mos kursni tanlang
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/auth/register" 
                className="btn btn-lg bg-white text-primary-600 hover:bg-gray-100"
              >
                <CheckCircleIcon className="mr-2 w-5 h-5" />
                Hozir Boshlash
              </Link>
              
              <Link 
                href="/about" 
                className="btn btn-lg border-2 border-white text-white hover:bg-white hover:text-primary-600"
              >
                Ko\'proq Ma\'lumot
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}