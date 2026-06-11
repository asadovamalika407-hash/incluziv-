import axios from 'axios'
import Cookies from 'js-cookie'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1'

// Create axios instance
export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('accessToken')
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response
  },
  async (error) => {
    const originalRequest = error.config

    // Handle 401 Unauthorized
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        // Try to refresh token
        const refreshResponse = await api.post('/auth/refresh')
        const { accessToken } = refreshResponse.data

        // Update token in cookies
        Cookies.set('accessToken', accessToken, {
          expires: 7,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax'
        })

        // Retry original request with new token
        originalRequest.headers.Authorization = `Bearer ${accessToken}`
        return api(originalRequest)

      } catch (refreshError) {
        // Refresh failed, redirect to login
        Cookies.remove('accessToken')
        
        if (typeof window !== 'undefined') {
          window.location.href = '/auth/login'
        }
        
        return Promise.reject(refreshError)
      }
    }

    // Handle network errors
    if (!error.response) {
      error.message = 'Tarmoq xatosi. Internetga ulanishni tekshiring.'
    } else {
      // Handle other HTTP errors
      const status = error.response.status
      const data = error.response.data

      switch (status) {
        case 400:
          error.message = data.message || 'Noto\'g\'ri so\'rov'
          break
        case 403:
          error.message = 'Ruxsat etilmagan'
          break
        case 404:
          error.message = 'Topilmadi'
          break
        case 409:
          error.message = data.message || 'Konflikt yuzaga keldi'
          break
        case 422:
          error.message = data.message || 'Ma\'lumotlarni tekshiring'
          break
        case 500:
          error.message = 'Server xatosi'
          break
        default:
          error.message = data.message || 'Kutilmagan xato'
      }
    }

    return Promise.reject(error)
  }
)

// API endpoints
export const authAPI = {
  login: (credentials: { usernameOrEmailOrPhone: string; password: string }) =>
    api.post('/auth/login', credentials),

  register: (userData: {
    username: string
    email: string
    phone: string
    password: string
    firstName: string
    lastName: string
    role?: string
    disabilityType?: string
    accessibilityNeeds?: Record<string, any>
  }) => api.post('/auth/register', userData),

  getProfile: () => api.get('/auth/me'),
  
  refreshToken: () => api.post('/auth/refresh'),

  updateProfile: (userData: any) => api.patch('/auth/profile', userData),

  changePassword: (passwords: {
    currentPassword: string
    newPassword: string
    confirmPassword: string
  }) => api.patch('/auth/password', passwords),

  requestPasswordReset: (email: string) =>
    api.post('/auth/forgot-password', { email }),

  resetPassword: (data: {
    token: string
    password: string
    confirmPassword: string
  }) => api.post('/auth/reset-password', data),

  verifyEmail: (token: string) => api.post('/auth/verify-email', { token }),

  resendEmailVerification: () => api.post('/auth/resend-verification'),
}

export const usersAPI = {
  getAll: (params?: {
    page?: number
    limit?: number
    search?: string
    role?: string
    status?: string
  }) => api.get('/users', { params }),

  getById: (id: string) => api.get(`/users/${id}`),

  update: (id: string, userData: any) => api.patch(`/users/${id}`, userData),

  delete: (id: string) => api.delete(`/users/${id}`),

  getStatistics: () => api.get('/users/statistics'),
}

export const coursesAPI = {
  getAll: (params?: {
    page?: number
    limit?: number
    search?: string
    category?: string
    level?: string
    isFree?: boolean
  }) => api.get('/courses', { params }),

  getById: (id: string) => api.get(`/courses/${id}`),

  create: (courseData: any) => api.post('/courses', courseData),

  update: (id: string, courseData: any) => api.patch(`/courses/${id}`, courseData),

  delete: (id: string) => api.delete(`/courses/${id}`),

  enroll: (courseId: string) => api.post(`/courses/${courseId}/enroll`),

  getLessons: (courseId: string) => api.get(`/courses/${courseId}/lessons`),

  getProgress: (courseId: string) => api.get(`/courses/${courseId}/progress`),
}

export const lessonsAPI = {
  getById: (id: string) => api.get(`/lessons/${id}`),

  markAsCompleted: (id: string) => api.post(`/lessons/${id}/complete`),

  updateProgress: (id: string, progress: {
    watchPercentage?: number
    watchDuration?: number
  }) => api.patch(`/lessons/${id}/progress`, progress),
}

export const testsAPI = {
  getById: (id: string) => api.get(`/tests/${id}`),

  startAttempt: (testId: string) => api.post(`/tests/${testId}/start`),

  submitAttempt: (testId: string, answers: any[]) =>
    api.post(`/tests/${testId}/submit`, { answers }),

  getAttempts: (testId: string) => api.get(`/tests/${testId}/attempts`),
}

export const certificatesAPI = {
  getMyCertificates: () => api.get('/certificates/my'),

  getById: (id: string) => api.get(`/certificates/${id}`),

  verify: (certificateNumber: string) =>
    api.get(`/certificates/verify/${certificateNumber}`),

  download: (id: string) => api.get(`/certificates/${id}/download`, {
    responseType: 'blob'
  }),
}

export const chatAPI = {
  getRooms: () => api.get('/chat/rooms'),

  getMessages: (roomId: string, params?: {
    page?: number
    limit?: number
  }) => api.get(`/chat/rooms/${roomId}/messages`, { params }),

  sendMessage: (roomId: string, message: {
    messageText?: string
    messageType?: 'text' | 'file' | 'image' | 'video'
    fileUrl?: string
  }) => api.post(`/chat/rooms/${roomId}/messages`, message),

  markAsRead: (roomId: string) => api.patch(`/chat/rooms/${roomId}/read`),
}

export const forumAPI = {
  getCategories: () => api.get('/forum/categories'),

  getTopics: (categoryId?: string, params?: {
    page?: number
    limit?: number
    search?: string
  }) => api.get('/forum/topics', { 
    params: { categoryId, ...params }
  }),

  getTopicById: (id: string) => api.get(`/forum/topics/${id}`),

  createTopic: (topicData: {
    categoryId: string
    title: string
    content: string
    courseId?: string
  }) => api.post('/forum/topics', topicData),

  createPost: (topicId: string, content: string) =>
    api.post(`/forum/topics/${topicId}/posts`, { content }),

  getPosts: (topicId: string, params?: {
    page?: number
    limit?: number
  }) => api.get(`/forum/topics/${topicId}/posts`, { params }),
}

export default api