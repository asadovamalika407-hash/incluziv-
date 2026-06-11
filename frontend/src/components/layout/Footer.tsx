'use client'

import Link from 'next/link'
import { 
  AcademicCapIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline'
import {
  FacebookIcon,
  TelegramIcon,
  YoutubeIcon,
  InstagramIcon
} from '@/components/icons/SocialIcons'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const navigation = {
    platform: [
      { name: 'Kurslar', href: '/courses' },
      { name: 'Mentorlar', href: '/mentors' },
      { name: 'Forum', href: '/forum' },
      { name: 'Sertifikatlar', href: '/certificates' }
    ],
    support: [
      { name: 'Yordam Markazi', href: '/help' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Texnik Yordam', href: '/support' },
      { name: 'Bog\'lanish', href: '/contact' }
    ],
    legal: [
      { name: 'Maxfiylik Siyosati', href: '/privacy' },
      { name: 'Foydalanish Shartlari', href: '/terms' },
      { name: 'Accessibility', href: '/accessibility' }
    ],
    social: [
      {
        name: 'Facebook',
        href: 'https://facebook.com/inclusiveedu',
        icon: FacebookIcon
      },
      {
        name: 'Telegram',
        href: 'https://t.me/inclusiveedu',
        icon: TelegramIcon
      },
      {
        name: 'YouTube',
        href: 'https://youtube.com/inclusiveedu',
        icon: YoutubeIcon
      },
      {
        name: 'Instagram',
        href: 'https://instagram.com/inclusiveedu',
        icon: InstagramIcon
      }
    ]
  }

  return (
    <footer className="bg-gray-900 text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <AcademicCapIcon className="w-8 h-8 text-primary-400" />
              <span className="text-xl font-bold">Inclusive Edu</span>
            </div>
            
            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              Maxsus ta'limga muhtoj 15-25 yosh oralig'idagi yoshlar uchun 
              professional onlayn ta'lim platformasi. Sifatli ta'lim, mentorlik 
              va qo'llab-quvvatlash.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPinIcon className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  Toshkent, O'zbekiston
                </span>
              </div>
              
              <div className="flex items-center space-x-3">
                <PhoneIcon className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <a 
                  href="tel:+998712345678"
                  className="text-gray-300 text-sm hover:text-white transition-colors focus:ring-2 focus:ring-primary-400 rounded"
                >
                  +998 (71) 234-56-78
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <EnvelopeIcon className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <a 
                  href="mailto:info@inclusive-edu.uz"
                  className="text-gray-300 text-sm hover:text-white transition-colors focus:ring-2 focus:ring-primary-400 rounded"
                >
                  info@inclusive-edu.uz
                </a>
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Platforma</h3>
            <ul className="space-y-2">
              {navigation.platform.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm focus:ring-2 focus:ring-primary-400 rounded block py-1"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Yordam</h3>
            <ul className="space-y-2">
              {navigation.support.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm focus:ring-2 focus:ring-primary-400 rounded block py-1"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Social */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Huquqiy</h3>
            <ul className="space-y-2 mb-6">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm focus:ring-2 focus:ring-primary-400 rounded block py-1"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Media */}
            <h4 className="text-md font-semibold mb-3">Ijtimoiy Tarmoqlar</h4>
            <div className="flex space-x-3">
              {navigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors focus:ring-2 focus:ring-primary-400 rounded p-1"
                  aria-label={`${item.name}da kuzatish`}
                >
                  <item.icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-lg font-semibold mb-2">Yangiliklardan Xabardor Bo'ling</h3>
            <p className="text-gray-300 text-sm mb-4">
              Yangi kurslar va platforma yangiliklari haqida birinchi bo'lib bilib oling
            </p>
            
            <form className="flex flex-col sm:flex-row gap-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Email manzil
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Email manzilingiz"
                className="form-input flex-1 bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:ring-primary-400 focus:border-primary-400"
                required
              />
              <button
                type="submit"
                className="btn btn-primary whitespace-nowrap"
              >
                Obuna Bo'lish
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Inclusive Edu. Barcha huquqlar himoyalangan.
            </p>
            
            <div className="mt-4 md:mt-0">
              <p className="text-gray-400 text-sm">
                WCAG 2.1 AA muvofiq ishlab chiqilgan
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Accessibility Statement */}
      <div className="bg-gray-950 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-500 text-xs">
              Bu veb-sayt maxsus ehtiyojlarga ega foydalanuvchilar uchun moslashtirilgan. 
              <Link 
                href="/accessibility" 
                className="text-primary-400 hover:text-primary-300 ml-1 focus:ring-2 focus:ring-primary-400 rounded"
              >
                Accessibility ma'lumotlari →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}