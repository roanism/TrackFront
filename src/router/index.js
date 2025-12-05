/*import { createRouter, createWebHistory } from 'vue-router'

// Auth views
import LoginView from '@/views/auth/LoginView.vue'
import RegisterView from '@/views/auth/RegisterView.vue'

// Dashboard views
import AdminDashboardView from '@/views/dashboard/AdminDashboardView.vue'
import StudentDashboardView from '@/views/dashboard/StudentDashboardView.vue'

const routes = [
  { path: '/', name: 'Login', component: LoginView },
  { path: '/register', name: 'Register', component: RegisterView },

  {
    path: '/admin-dashboard',
    name: 'AdminDashboard',
    component: AdminDashboardView,
    meta: { requiresAuth: true, role: 'admin' },
  },

  {
    path: '/student-dashboard',
    name: 'StudentDashboard',
    component: StudentDashboardView,
    meta: { requiresAuth: true, role: 'student' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// ==============================
// Role-Based & Auth Navigation Guard
// ==============================
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const userRole = (localStorage.getItem('userRole') || '').toLowerCase()

  // Route requires auth but no token → redirect to login
  if (to.meta.requiresAuth && !token) {
    return next('/')
  }

  // Route requires specific role but user's role doesn't match → redirect to login
  if (to.meta.role && to.meta.role.toLowerCase() !== userRole) {
    return next('/')
  }

  next()
})

export default router
*/

import { createRouter, createWebHistory } from 'vue-router'

// Auth views
import LoginView from '@/views/auth/LoginView.vue'
import RegisterView from '@/views/auth/RegisterView.vue'

// Dashboard views
import AdminDashboardView from '@/views/dashboard/AdminDashboardView.vue'
import StudentDashboardView from '@/views/dashboard/StudentDashboardView.vue'

const routes = [
  { path: '/', name: 'Login', component: LoginView },
  { path: '/register', name: 'Register', component: RegisterView },

  {
    path: '/admin-dashboard',
    name: 'AdminDashboard',
    component: AdminDashboardView,
    meta: { requiresAuth: true, role: 'admin' },
  },

  {
    path: '/student-dashboard',
    name: 'StudentDashboard',
    component: StudentDashboardView,
    meta: { requiresAuth: true, role: 'student' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// ==============================
// Role-Based & Authentication Guard
// ==============================
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const storedRole = localStorage.getItem('userRole') || ''
  const userRole = storedRole.toLowerCase()

  // If route requires authentication but no token → go to login
  if (to.meta.requiresAuth && !token) {
    return next('/')
  }

  // Role mismatch → go to login
  if (to.meta.role && to.meta.role.toLowerCase() !== userRole) {
    return next('/')
  }

  next()
})

export default router
